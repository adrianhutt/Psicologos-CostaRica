import { BarChart3, CalendarCheck, Camera, Check, CheckCircle2, CreditCard, Globe, HeartHandshake, MessageSquare, PlayCircle, Video } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Section } from '../components/ui'
import { SPECIALTIES } from '../data/taxonomy'

const PLANS = [
  { name: 'Básico', price: 'Gratis', desc: 'Para empezar a tener presencia.', features: ['Perfil público en el directorio', 'Aparecés en el mapa', 'Hasta 10 reservas al mes', 'Opiniones de pacientes'], cta: 'Crear perfil gratis' },
  { name: 'Profesional', price: '₡14.900', per: '/mes', desc: 'Todo para llenar tu agenda.', features: ['Reservas ilimitadas', 'Cobros con SINPE Móvil y tarjeta', 'Recordatorios por WhatsApp', 'Videollamadas integradas', 'Estadísticas del perfil', 'Posición destacada en búsquedas'], cta: 'Probar 30 días gratis', highlight: true },
  { name: 'Clínica', price: '₡39.900', per: '/mes', desc: 'Para centros y equipos.', features: ['Hasta 8 profesionales', 'Agenda compartida', 'Página de la clínica', 'Facturación electrónica', 'Soporte prioritario'], cta: 'Hablar con ventas' },
]

export default function ForPros() {
  const [sent, setSent] = useState(false)
  const [photo, setPhoto] = useState<string | null>(null)
  return (
    <>
      <section className="bg-gradient-to-br from-brand-900 to-brand-700 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-sm">Para psicólogos y psicólogas</span>
            <h1 className="mt-5 text-4xl sm:text-5xl font-bold leading-tight">Más pacientes, menos tiempo en administración.</h1>
            <p className="mt-4 text-lg text-brand-100">Tu perfil en el directorio de psicología más fácil de usar de Costa Rica, con agenda en línea, cobros y videollamadas en un solo lugar.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#registro" className="rounded-xl bg-sun text-slate-900 px-6 py-3 font-semibold">Crear mi perfil</a>
              <Link to="/panel" className="rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">Ver panel de ejemplo</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['+3.200', 'búsquedas al mes (demo)'], ['68%', 'de reservas fuera de horario'], ['4 min', 'para crear tu perfil'], ['0', 'comisiones por cita en plan Pro']].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white/10 border border-white/15 p-5">
                <div className="text-3xl font-bold text-sun">{n}</div>
                <div className="text-sm text-brand-100/80 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section title="Todo lo que necesitás para tu consulta">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            [Globe, 'Perfil profesional', 'Mostrá tu formación, enfoques, tarifas y ubicación en el mapa.'],
            [CalendarCheck, 'Agenda en línea 24/7', 'Tus pacientes reservan solos; vos definís horarios y bloqueos.'],
            [CreditCard, 'Cobros integrados', 'SINPE Móvil, tarjeta y prepago de paquetes de sesiones.'],
            [Video, 'Videollamada segura', 'Sesiones en línea sin instalar nada, con sala de espera.'],
            [MessageSquare, 'Recordatorios automáticos', 'Menos ausencias con recordatorios por correo y WhatsApp.'],
            [BarChart3, 'Estadísticas', 'Visitas, conversiones e ingresos de tu consulta en un vistazo.'],
            [PlayCircle, 'Video de presentación', 'Pegá un enlace de YouTube o Vimeo y los pacientes te conocen antes de la primera cita.'],
            [HeartHandshake, 'Talleres, cursos y congresos', 'Publicá tus talleres y grupos para el público, o tu formación para colegas, y recibí inscripciones.'],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Globe
            return (
              <div key={t as string} className="rounded-3xl bg-white border border-slate-200 p-6">
                <div className="w-11 h-11 rounded-xl bg-brand-100 text-brand-800 grid grid-cols-1 place-items-center"><I size={20} /></div>
                <h3 className="mt-4 font-semibold">{t as string}</h3>
                <p className="mt-1 text-sm text-slate-600">{d as string}</p>
              </div>
            )
          })}
        </div>
      </Section>

      <Section title="Planes" subtitle="Precios de ejemplo para la demo.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((p) => (
            <div key={p.name} className={`rounded-3xl p-7 flex flex-col ${p.highlight ? 'bg-brand-800 text-white ring-4 ring-brand-200' : 'bg-white border border-slate-200'}`}>
              {p.highlight && <span className="self-start rounded-full bg-sun text-slate-900 text-xs font-bold px-3 py-1 mb-3">Más elegido</span>}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className={`text-sm ${p.highlight ? 'text-brand-100' : 'text-slate-500'}`}>{p.desc}</p>
              <div className="mt-4"><span className="text-4xl font-bold">{p.price}</span><span className="text-sm opacity-70">{p.per}</span></div>
              <ul className="mt-6 space-y-2 text-sm flex-1">
                {p.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className={p.highlight ? 'text-sun' : 'text-brand-600'} /> {f}</li>)}
              </ul>
              <a href="#registro" className={`mt-6 text-center rounded-xl py-3 font-semibold ${p.highlight ? 'bg-sun text-slate-900' : 'bg-slate-900 text-white'}`}>{p.cta}</a>
            </div>
          ))}
        </div>
      </Section>

      <Section id="registro" title="Creá tu perfil" subtitle="Solicitud de registro (demo). Verificamos tu colegiatura antes de publicar el perfil.">
        <div className="max-w-2xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
          {sent ? (
            <div className="text-center py-8">
              <CheckCircle2 size={52} className="mx-auto text-brand-600" />
              <h3 className="mt-3 text-xl font-bold">¡Solicitud recibida!</h3>
              <p className="mt-1 text-slate-600">Revisaremos tu colegiatura y te escribiremos en 24–48 h (simulado).</p>
              <Link to="/panel" className="mt-5 inline-block rounded-xl bg-brand-700 text-white px-5 py-2.5 font-semibold">Explorar el panel de ejemplo</Link>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="sm:col-span-2 flex items-center gap-4 cursor-pointer">
                <div className="w-20 h-20 rounded-2xl bg-brand-50 border-2 border-dashed border-brand-200 grid place-items-center overflow-hidden shrink-0">
                  {photo ? <img src={photo} alt="Vista previa" className="w-full h-full object-cover" /> : <Camera className="text-brand-400" />}
                </div>
                <div>
                  <div className="font-medium text-sm">{photo ? 'Cambiar foto' : 'Subí tu foto de perfil'}</div>
                  <div className="text-xs text-slate-500">Una foto profesional y sonriente genera más confianza. JPG o PNG.</div>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => { const file = e.target.files?.[0]; if (file) setPhoto(URL.createObjectURL(file)) }}
                />
              </label>
              <input required placeholder="Nombre completo" className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2.5" />
              <input required type="email" placeholder="Correo profesional" className="rounded-xl border border-slate-200 px-3 py-2.5" />
              <input required placeholder="Teléfono" className="rounded-xl border border-slate-200 px-3 py-2.5" />
              <input required placeholder="Código de colegiado/a" className="rounded-xl border border-slate-200 px-3 py-2.5" />
              <select required defaultValue="" className="rounded-xl border border-slate-200 px-3 py-2.5 bg-white">
                <option value="" disabled>Especialidad principal</option>
                {SPECIALTIES.map((s) => <option key={s.id}>{s.label}</option>)}
              </select>
              <label className="sm:col-span-2 flex items-start gap-2 text-sm text-slate-600">
                <input required type="checkbox" className="accent-brand-700 w-4 h-4 mt-0.5" /> Confirmo que cuento con colegiatura activa y acepto los términos de uso.
              </label>
              <button className="sm:col-span-2 rounded-xl bg-brand-700 text-white py-3 font-semibold">Enviar solicitud</button>
            </form>
          )}
        </div>
      </Section>
    </>
  )
}
