import { ArrowRight, CalendarCheck, ChevronDown, Lock, MapPin, Search, ShieldCheck, Sparkles, Video } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import MapView from '../components/MapView'
import EventCard from '../components/EventCard'
import PsychologistCard from '../components/PsychologistCard'
import { Section } from '../components/ui'
import { EVENTS } from '../data/events'
import { PROVINCES, SPECIALTIES } from '../data/taxonomy'
import { getAll } from '../lib/api'

const FAQ = [
  ['¿Cuál es la diferencia entre psicólogo y psiquiatra?', 'El psicólogo trabaja mediante psicoterapia y evaluación psicológica. El psiquiatra es médico y puede recetar medicamentos. Muchas veces trabajan en conjunto; si tu psicólogo lo considera necesario, te referirá.'],
  ['¿Cuánto cuesta una sesión de psicología en Costa Rica?', 'En Sereno encontrás sesiones desde ₡22.000 hasta ₡45.000, según la especialidad, experiencia y modalidad. Muchos profesionales ofrecen descuento en la primera sesión.'],
  ['¿La terapia en línea funciona igual?', 'Para la mayoría de motivos de consulta, la terapia por videollamada tiene resultados comparables a la presencial. Es ideal si vivís lejos o tenés poco tiempo.'],
  ['¿Cómo sé que el profesional está colegiado?', 'Los perfiles con la insignia de verificación pasaron una revisión de identidad y colegiatura activa ante el Colegio de Profesionales en Psicología de Costa Rica.'],
  ['¿Es confidencial?', 'Sí. Lo que hablés en consulta está protegido por el secreto profesional y tus datos en la plataforma se manejan de forma cifrada.'],
]

export default function Home() {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [province, setProvince] = useState('')
  const [faq, setFaq] = useState<number | null>(0)
  const all = getAll()
  const featured = [...all].sort((a, b) => b.rating * 100 + b.reviewCount - (a.rating * 100 + a.reviewCount)).slice(0, 3)

  const go = (e: React.FormEvent) => {
    e.preventDefault()
    const sp = new URLSearchParams()
    const match = SPECIALTIES.find((s) => s.label.toLowerCase() === q.trim().toLowerCase())
    if (match) sp.set('especialidad', match.id)
    else if (q) sp.set('q', q)
    if (province) sp.set('provincia', province)
    nav(`/buscar?${sp}`)
  }

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-300 via-brand-100 to-sky-page text-slate-900">
        <div className="absolute -left-20 top-10 w-80 h-32 rounded-full bg-white/70 blur-2xl" />
        <div className="absolute left-1/3 top-24 w-96 h-24 rounded-full bg-white/60 blur-2xl" />
        <div className="absolute -right-10 -top-16 w-72 h-72 rounded-full bg-sun/60 blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 text-brand-800 px-3 py-1 text-sm font-medium shadow-sm">
              <Sparkles size={14} /> {all.length} psicólogos en las 7 provincias
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Encontrá al psicólogo <span className="text-brand-600">ideal para vos</span>, cerca o en línea.
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-xl">
              Compará perfiles verificados, precios y opiniones reales. Agendá tu cita en minutos, sin llamadas.
            </p>

            <form onSubmit={go} className="mt-8 bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-xl shadow-brand-700/15 ring-1 ring-brand-100">
              <label className="flex items-center gap-2 flex-1 px-3">
                <Search size={20} className="text-slate-400" />
                <input
                  list="specialties"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Ansiedad, pareja, TDAH, nombre…"
                  className="w-full py-3 text-slate-800 outline-none placeholder:text-slate-400"
                />
                <datalist id="specialties">{SPECIALTIES.map((s) => <option key={s.id} value={s.label} />)}</datalist>
              </label>
              <label className="flex items-center gap-2 px-3 sm:border-l border-slate-200">
                <MapPin size={20} className="text-slate-400" />
                <select value={province} onChange={(e) => setProvince(e.target.value)} className="py-3 text-slate-800 outline-none bg-transparent">
                  <option value="">Todo el país</option>
                  {PROVINCES.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
              <button className="rounded-xl bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 font-semibold">Buscar</button>
            </form>

            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="text-slate-600">Popular:</span>
              {['ansiedad', 'pareja', 'infantil', 'depresion', 'tdah'].map((id) => (
                <Link key={id} to={`/buscar?especialidad=${id}`} className="rounded-full bg-white/80 hover:bg-white text-slate-700 px-3 py-0.5 shadow-sm">
                  {SPECIALTIES.find((s) => s.id === id)!.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative rounded-3xl overflow-hidden ring-8 ring-white/70 h-[440px] shadow-2xl shadow-brand-700/20">
            <MapView
              items={all}
              className="h-full w-full"
              onPick={(o) => nav(`/buscar?lat=${o.lat.toFixed(4)}&lng=${o.lng.toFixed(4)}&orden=distance`)}
            />
            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-[500] rounded-full bg-brand-900/90 text-white text-sm font-medium px-4 py-2 shadow-lg whitespace-nowrap">
              👆 Tocá el mapa y te mostramos quién te queda más cerca
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          {[
            [ShieldCheck, 'Profesionales colegiados', 'Verificamos identidad y colegiatura'],
            [Video, 'Presencial o en línea', 'Terapia donde estés'],
            [CalendarCheck, 'Agenda inmediata', 'Disponibilidad en tiempo real'],
            [Lock, '100% confidencial', 'Tus datos protegidos'],
          ].map(([Icon, t, s]) => {
            const I = Icon as typeof ShieldCheck
            return (
              <div key={t as string} className="flex gap-3 items-start">
                <I className="text-brand-600 shrink-0" />
                <div><div className="font-semibold text-slate-900">{t as string}</div><div className="text-slate-500">{s as string}</div></div>
              </div>
            )
          })}
        </div>
      </div>

      {/* SPECIALTIES */}
      <Section title="¿Qué te gustaría trabajar?" subtitle="Elegí un tema y te mostramos profesionales con experiencia en eso.">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {SPECIALTIES.slice(0, 15).map((s) => {
            const n = all.filter((p) => p.specialties.includes(s.id)).length
            return (
              <Link key={s.id} to={`/buscar?especialidad=${s.id}`} className="group rounded-2xl bg-white border border-slate-200 p-4 hover:border-brand-500 hover:shadow-md transition">
                <div className="text-2xl">{s.emoji}</div>
                <div className="mt-2 font-semibold text-slate-900 group-hover:text-brand-700">{s.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{n} profesionales</div>
              </Link>
            )
          })}
        </div>
        <Link to="/buscar" className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-700">Ver todas las especialidades <ArrowRight size={16} /></Link>
      </Section>

      {/* QUIZ CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl bg-amber-50 border border-amber-100 p-8 sm:p-12 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">¿No sabés por dónde empezar?</h2>
            <p className="mt-2 text-slate-700 max-w-xl">Respondé 6 preguntas rápidas y te recomendamos los psicólogos que mejor encajan con lo que buscás, tu presupuesto y tu ubicación.</p>
          </div>
          <Link to="/test" className="inline-flex items-center gap-2 rounded-xl bg-brand-800 text-white px-6 py-3.5 font-semibold hover:bg-brand-900">
            Hacer el test (2 min) <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FEATURED */}
      <Section title="Profesionales destacados" subtitle="Los mejor valorados por sus pacientes este mes.">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((p) => <PsychologistCard key={p.id} p={p} />)}
        </div>
      </Section>

      {/* EVENTS */}
      <Section title="Próximos talleres y grupos" subtitle="Espacios grupales para aprender herramientas y acompañarte con otras personas, presenciales o en línea.">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EVENTS.filter((e) => e.audience === 'publico').slice(0, 3).map((e) => <EventCard key={e.id} e={e} />)}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-brand-700">
          <Link to="/eventos?para=publico" className="inline-flex items-center gap-1">Ver todos los talleres <ArrowRight size={16} /></Link>
          <Link to="/eventos?para=profesionales" className="inline-flex items-center gap-1">Cursos y congresos para profesionales <ArrowRight size={16} /></Link>
        </div>
      </Section>

      {/* HOW */}
      <section className="bg-white border-y border-slate-200">
        <Section title="Así de fácil funciona">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              ['1', 'Buscá', 'Filtrá por especialidad, ubicación, precio, modalidad, enfoque y más. Mirá el mapa para encontrar a alguien cerca.'],
              ['2', 'Compará', 'Leé perfiles completos, formación, tarifas y opiniones verificadas de otros pacientes.'],
              ['3', 'Agendá', 'Elegí día y hora, pagá con SINPE Móvil o tarjeta y recibí la confirmación al instante.'],
            ].map(([n, t, d]) => (
              <div key={n}>
                <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-800 grid grid-cols-1 place-items-center text-xl font-bold">{n}</div>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* PROVINCES */}
      <Section title="Psicólogos por provincia">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {PROVINCES.map((pr) => (
            <Link key={pr} to={`/buscar?provincia=${encodeURIComponent(pr)}`} className="rounded-2xl bg-white border border-slate-200 p-4 hover:border-brand-500 text-center">
              <MapPin className="mx-auto text-brand-600" size={20} />
              <div className="mt-1 font-semibold text-sm">{pr}</div>
              <div className="text-xs text-slate-500">{all.filter((p) => p.province === pr).length} profesionales</div>
            </Link>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section title="Preguntas frecuentes">
        <div className="max-w-3xl divide-y divide-slate-200 rounded-2xl bg-white border border-slate-200">
          {FAQ.map(([q, a], i) => (
            <div key={q}>
              <button className="w-full flex justify-between items-center gap-4 p-5 text-left font-medium" onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>
                {q} <ChevronDown size={18} className={`shrink-0 transition ${faq === i ? 'rotate-180' : ''}`} />
              </button>
              {faq === i && <p className="px-5 pb-5 -mt-2 text-slate-600">{a}</p>}
            </div>
          ))}
        </div>
      </Section>

      {/* PRO CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-brand-900 text-white p-8 sm:p-12 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">¿Sos psicólogo/a?</h2>
            <p className="mt-2 text-brand-100 max-w-xl">Llegá a más pacientes, gestioná tu agenda y cobrá en línea. Creá tu perfil gratis.</p>
          </div>
          <Link to="/profesionales" className="inline-flex items-center gap-2 rounded-xl bg-sun text-slate-900 px-6 py-3.5 font-semibold">
            Unirme a Sereno <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
