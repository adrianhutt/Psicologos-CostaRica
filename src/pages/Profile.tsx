import { ArrowLeft, Award, Building2, CalendarDays, CheckCircle2, Clock, GraduationCap, HeartHandshake, Languages, MapPin, MessageCircle, Monitor, Navigation, PlayCircle, Quote, Share2, ShieldCheck, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import BookingModal, { DayPicker, SlotPicker } from '../components/BookingModal'
import EventCard from '../components/EventCard'
import MapView from '../components/MapView'
import PsychologistCard from '../components/PsychologistCard'
import { Avatar, Chip, FavButton, Modal, Stars, Verified, VideoPlayer } from '../components/ui'
import { eventsBy } from '../data/events'
import { APPROACHES, approachLabel, populationLabel, specialtyLabel } from '../data/taxonomy'
import { getAll, getById } from '../lib/api'
import { crc, fmtDate, fmtShort } from '../lib/format'
import { useStore } from '../lib/store'
import { parseVideo } from '../lib/video'

const TABS = [
  ['video', 'Video'],
  ['sobre', 'Sobre mí'],
  ['formacion', 'Formación'],
  ['eventos', 'Talleres'],
  ['tarifas', 'Tarifas'],
  ['opiniones', 'Opiniones'],
  ['ubicacion', 'Ubicación'],
] as const

const num = (n: number) => n.toLocaleString('es-CR')

export default function Profile() {
  const { id } = useParams()
  const p = getById(id ?? '')
  const [day, setDay] = useState<Date | null>(null)
  const [slot, setSlot] = useState('')
  const [booking, setBooking] = useState(false)
  const [contact, setContact] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const videoUrl = useStore((s) => (id ? s.videos[id] : undefined))

  if (!p) return <div className="p-20 text-center">Perfil no encontrado. <Link to="/buscar" className="text-brand-700 font-semibold">Volver a buscar</Link></div>

  const similar = getAll()
    .filter((o) => o.id !== p.id && o.specialties.some((s) => p.specialties.includes(s)))
    .sort((a, b) => b.specialties.filter((s) => p.specialties.includes(s)).length - a.specialties.filter((s) => p.specialties.includes(s)).length)
    .slice(0, 3)

  const share = async () => {
    await navigator.clipboard?.writeText(location.href).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const hasVideo = !!videoUrl && !!parseVideo(videoUrl)
  const events = eventsBy(p.id)
  const tabs = TABS.filter(([t]) => (t !== 'video' || hasVideo) && (t !== 'eventos' || events.length > 0))
  const stats = [
    [Users, num(p.stats.patients), 'personas atendidas'],
    [CheckCircle2, num(p.stats.completed), 'procesos finalizados'],
    [CalendarDays, num(p.stats.sessions), 'sesiones realizadas'],
  ] as const

  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: p.reviews.filter((r) => r.rating === s).length }))

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
      <Link to="/buscar" className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"><ArrowLeft size={16} /> Volver a resultados</Link>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
        <div className="min-w-0">
          {/* encabezado */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row gap-6">
              <Avatar p={p} size={120} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{p.name}</h1>
                  {p.verified && <Verified className="mt-2" />}
                </div>
                <p className="text-slate-600 text-lg">{p.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                  <span className="flex items-center gap-1"><Stars value={p.rating} /> <b className="text-slate-900">{p.rating}</b> ({p.reviewCount} opiniones)</span>
                  <span className="flex items-center gap-1"><MapPin size={15} /> {p.canton}, {p.province}</span>
                  <span className="flex items-center gap-1"><Award size={15} /> {p.years} años de experiencia</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.presencial && <Chip tone="soft"><Building2 size={12} /> Presencial</Chip>}
                  {p.virtual && <Chip tone="soft"><Monitor size={12} /> En línea</Chip>}
                  <Chip><Clock size={12} /> Responde en ~{p.responseHours} h</Chip>
                  {p.verified && <Chip><ShieldCheck size={12} /> Colegiado/a · {p.license}</Chip>}
                </div>
              </div>
              <div className="flex sm:flex-col gap-2">
                <FavButton id={p.id} />
                <button onClick={share} className="grid grid-cols-1 place-items-center rounded-full w-9 h-9 bg-white border border-slate-200" aria-label="Compartir perfil"><Share2 size={16} /></button>
              </div>
            </div>
            {copied && <p className="mt-2 text-xs text-brand-700">Enlace copiado ✓</p>}
            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {stats.map(([Icon, value, label]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50/60 px-3 py-3 sm:px-4">
                  <div className="flex items-center gap-1.5 text-xl sm:text-2xl font-bold text-slate-900 tabular-nums"><Icon size={18} className="text-brand-600 shrink-0" /> {value}</div>
                  <div className="text-xs sm:text-sm text-slate-500">{label}</div>
                </div>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">Registro de su práctica en Sereno (datos de demostración). “Finalizado” = proceso cerrado con alta.</p>
            {hasVideo && (
              <a href="#video" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-800">
                <PlayCircle size={18} /> Ver video de presentación
              </a>
            )}
            <blockquote className="mt-6 rounded-2xl bg-brand-50 p-4 flex gap-3 text-brand-900 italic">
              <Quote size={20} className="shrink-0 text-brand-500" /> {p.quote}
            </blockquote>
          </div>

          {/* pestañas como anclas */}
          <nav className="sticky top-16 z-[100] bg-sky-page/95 backdrop-blur mt-6 flex gap-1 overflow-x-auto py-2 border-b border-slate-200">
            {tabs.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-white whitespace-nowrap">{label}</a>
            ))}
          </nav>

          {hasVideo && (
            <section id="video" className="scroll-mt-32 mt-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold flex items-center gap-2"><PlayCircle size={20} className="text-brand-600" /> Conocé a {p.name.split(' ')[0]}</h2>
              <p className="mt-1 text-sm text-slate-500">Un video corto donde cuenta cómo trabaja y qué podés esperar de la primera sesión.</p>
              <div className="mt-4"><VideoPlayer url={videoUrl!} title={`Video de presentación de ${p.name}`} /></div>
            </section>
          )}

          <section id="sobre" className="scroll-mt-32 mt-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold">Sobre mí</h2>
              <p className="mt-3 text-slate-700 leading-relaxed">{p.bio}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Especialidades</h3>
              <div className="flex flex-wrap gap-2">{p.specialties.map((s) => <Link key={s} to={`/buscar?especialidad=${s}`}><Chip tone="soft">{specialtyLabel(s)}</Chip></Link>)}</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-1.5"><Users size={16} /> Atiende a</h3>
                <ul className="text-sm text-slate-700 space-y-1">{p.populations.map((x) => <li key={x}>• {populationLabel(x)}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-1.5"><Languages size={16} /> Idiomas</h3>
                <ul className="text-sm text-slate-700 space-y-1">{p.languages.map((x) => <li key={x}>• {x}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Enfoques</h3>
                <ul className="text-sm text-slate-700 space-y-1">{p.approaches.map((x) => <li key={x}>• {approachLabel(x)}</li>)}</ul>
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 space-y-2">
              {p.approaches.map((a) => (
                <p key={a}><b className="text-slate-800">{approachLabel(a)}:</b> {APPROACHES.find((x) => x.id === a)?.desc}</p>
              ))}
            </div>
          </section>

          <section id="formacion" className="scroll-mt-32 mt-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold">Formación y credenciales</h2>
            <ol className="mt-4 space-y-4 border-l-2 border-brand-100 pl-5">
              {p.education.map((e) => (
                <li key={e.degree} className="relative">
                  <span className="absolute -left-[29px] top-0.5 w-4 h-4 rounded-full bg-brand-600 ring-4 ring-white" />
                  <div className="font-semibold flex items-center gap-2"><GraduationCap size={16} className="text-brand-700" /> {e.degree}</div>
                  <div className="text-sm text-slate-600">{e.school} · {e.year}</div>
                </li>
              ))}
              <li className="relative">
                <span className="absolute -left-[29px] top-0.5 w-4 h-4 rounded-full bg-brand-600 ring-4 ring-white" />
                <div className="font-semibold flex items-center gap-2"><ShieldCheck size={16} className="text-brand-700" /> Colegiatura activa</div>
                <div className="text-sm text-slate-600">Código {p.license} (ficticio, demo)</div>
              </li>
            </ol>
          </section>

          {events.length > 0 && (
            <section id="eventos" className="scroll-mt-32 mt-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold flex items-center gap-2"><HeartHandshake size={20} className="text-brand-600" /> Talleres y cursos que imparte</h2>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">{events.map((e) => <EventCard key={e.id} e={e} hideOrganizer />)}</div>
              <Link to="/eventos" className="mt-4 inline-block text-sm font-semibold text-brand-700">Ver todos los talleres, cursos y congresos →</Link>
            </section>
          )}

          <section id="tarifas" className="scroll-mt-32 mt-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold">Tarifas</h2>
            <div className="mt-4 divide-y divide-slate-100">
              {[
                ['Sesión individual', `${p.sessionMinutes} min`, p.price, true],
                ['Sesión de pareja o familia', '60–75 min', Math.round((p.price * 1.3) / 1000) * 1000, p.populations.includes('parejas') || p.populations.includes('familias')],
                ['Evaluación psicológica', 'Incluye informe escrito', Math.round((p.price * 3.5) / 1000) * 1000, p.specialties.includes('evaluacion') || p.specialties.includes('tdah')],
                ['Paquete de 4 sesiones', 'Ahorrá 10%', Math.round((p.price * 4 * 0.9) / 1000) * 1000, true],
              ]
                .filter((r) => r[3])
                .map(([t, s, price]) => (
                  <div key={t as string} className="flex justify-between py-3">
                    <div><div className="font-medium">{t as string}</div><div className="text-xs text-slate-500">{s as string}</div></div>
                    <div className="font-semibold">{crc(price as number)}</div>
                  </div>
                ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {p.firstSessionDiscount && <span className="rounded-lg bg-amber-50 text-amber-800 px-2 py-1 font-medium">20% de descuento en la primera sesión</span>}
              {p.acceptsInsurance && <span className="rounded-lg bg-sky-50 text-sky-800 px-2 py-1 font-medium">Emite factura para reintegro de seguro médico</span>}
              <span className="rounded-lg bg-slate-100 px-2 py-1">SINPE Móvil · Tarjeta · Efectivo</span>
            </div>
          </section>

          <section id="opiniones" className="scroll-mt-32 mt-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold">Opiniones de pacientes</h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-6 items-center">
              <div className="text-center">
                <div className="text-5xl font-bold">{p.rating}</div>
                <Stars value={p.rating} size={18} />
                <div className="text-sm text-slate-500 mt-1">{p.reviewCount} opiniones</div>
              </div>
              <div className="space-y-1.5">
                {dist.map(({ s, n }) => (
                  <div key={s} className="flex items-center gap-2 text-sm">
                    <span className="w-3">{s}</span>
                    <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full rounded-full bg-amber-400" style={{ width: `${(n / p.reviews.length) * 100}%` }} /></div>
                    <span className="w-6 text-right text-slate-500">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <ul className="mt-6 space-y-5">
              {p.reviews.map((r) => (
                <li key={r.id} className="border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2 text-sm">
                    <b>{r.author}</b><Stars value={r.rating} size={12} /><span className="text-slate-400">· {fmtShort(r.date)}</span>
                    <span className="ml-auto text-xs text-brand-700 flex items-center gap-1"><ShieldCheck size={12} /> Cita verificada</span>
                  </div>
                  <p className="mt-1.5 text-slate-700">{r.text}</p>
                  <div className="mt-2 flex gap-1.5">{r.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-400">Opiniones de ejemplo generadas para la demo.</p>
          </section>

          <section id="ubicacion" className="scroll-mt-32 mt-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold">Ubicación</h2>
            {p.presencial ? (
              <>
                <p className="mt-2 text-slate-700 flex items-center gap-1.5"><MapPin size={16} /> {p.address}</p>
                <div className="mt-4 h-72 rounded-2xl overflow-hidden border border-slate-200">
                  <MapView items={[p]} zoom={15} />
                </div>
                <div className="mt-3 flex gap-2">
                  <a href={`https://www.waze.com/ul?ll=${p.lat},${p.lng}&navigate=yes`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50"><Navigation size={15} /> Abrir en Waze</a>
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50"><MapPin size={15} /> Google Maps</a>
                </div>
              </>
            ) : (
              <p className="mt-2 text-slate-600">Este profesional atiende únicamente en línea, desde cualquier parte del país.</p>
            )}
          </section>
        </div>

        {/* sidebar reserva */}
        <aside className="lg:sticky lg:top-24 rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-baseline justify-between">
            <div><span className="text-2xl font-bold">{crc(p.price)}</span><span className="text-slate-500 text-sm"> / sesión</span></div>
            <span className="text-sm text-slate-500">{p.sessionMinutes} min</span>
          </div>
          {p.firstSessionDiscount && <p className="mt-1 text-sm text-amber-700">Primera sesión: {crc(Math.round((p.price * 0.8) / 500) * 500)}</p>}
          <h3 className="mt-5 font-semibold mb-2">Próxima disponibilidad</h3>
          <DayPicker p={p} value={day} onChange={(d) => { setDay(d); setSlot('') }} days={10} />
          {day && (
            <div className="mt-3">
              <p className="text-sm text-slate-600 mb-2 first-letter:uppercase">{fmtDate(day)}</p>
              <SlotPicker p={p} day={day} value={slot} onChange={setSlot} />
            </div>
          )}
          <button onClick={() => setBooking(true)} className="mt-5 w-full rounded-xl bg-brand-700 hover:bg-brand-800 text-white py-3 font-semibold">
            {slot ? `Reservar ${slot}` : 'Agendar cita'}
          </button>
          <button onClick={() => { setSent(false); setContact(true) }} className="mt-2 w-full rounded-xl border border-slate-200 py-3 font-semibold flex items-center justify-center gap-2 hover:bg-slate-50">
            <MessageCircle size={18} /> Enviar mensaje
          </button>
          <p className="mt-3 text-xs text-center text-slate-500">Cancelación gratuita hasta 24 h antes</p>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold">Profesionales similares</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{similar.map((s) => <PsychologistCard key={s.id} p={s} />)}</div>
        </section>
      )}

      {booking && <BookingModal p={p} open onClose={() => setBooking(false)} initialDay={slot ? day : null} initialSlot={slot || undefined} />}

      <Modal open={contact} onClose={() => setContact(false)}>
        <div className="p-6">
          {sent ? (
            <div className="text-center py-6">
              <MessageCircle size={44} className="mx-auto text-brand-600" />
              <h3 className="mt-3 text-lg font-bold">Mensaje enviado</h3>
              <p className="text-slate-600 text-sm mt-1">{p.name.split(' ')[0]} suele responder en ~{p.responseHours} horas (demo).</p>
              <button onClick={() => setContact(false)} className="mt-5 rounded-xl bg-brand-700 text-white px-5 py-2.5 font-semibold">Listo</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-3">
              <h3 className="text-lg font-bold">Escribile a {p.name.split(' ')[0]}</h3>
              <p className="text-sm text-slate-500">Hacé preguntas antes de agendar. Tu mensaje es privado.</p>
              <input required placeholder="Tu nombre" className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              <input required type="email" placeholder="Tu correo" className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              <textarea required rows={4} placeholder="Hola, quisiera saber si…" className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              <button className="w-full rounded-xl bg-brand-700 text-white py-3 font-semibold">Enviar</button>
            </form>
          )}
        </div>
      </Modal>
    </div>
  )
}
