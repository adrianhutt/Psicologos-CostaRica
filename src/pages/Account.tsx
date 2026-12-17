import { Building2, CalendarX, Heart, Monitor, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import PsychologistCard from '../components/PsychologistCard'
import { Avatar } from '../components/ui'
import { getById } from '../lib/api'
import { crc, fmtDate } from '../lib/format'
import { cancelAppointment, resetDemo, useStore } from '../lib/store'

export function MyAppointments() {
  const appts = useStore((s) => s.appointments)
  const today = new Date(new Date().setHours(0, 0, 0, 0))
  const sorted = [...appts].sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot))
  const upcoming = sorted.filter((a) => a.status === 'confirmada' && new Date(a.date) >= today)
  const past = sorted.filter((a) => a.status !== 'confirmada' || new Date(a.date) < today)

  const Row = ({ a }: { a: (typeof appts)[number] }) => {
    const p = getById(a.psychologistId)
    if (!p) return null
    return (
      <li className={`rounded-2xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row gap-4 sm:items-center ${a.status === 'cancelada' ? 'opacity-60' : ''}`}>
        <Avatar p={p} size={52} />
        <div className="flex-1 min-w-0">
          <Link to={`/psicologo/${p.id}`} className="font-semibold hover:text-brand-700">{p.name}</Link>
          <div className="text-sm text-slate-600 first-letter:uppercase">{fmtDate(a.date)} · {a.slot}</div>
          <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
            {a.modality === 'virtual' ? <><Monitor size={12} /> En línea</> : <><Building2 size={12} /> {p.address}</>} · {crc(a.price)} · Código {a.id}
          </div>
        </div>
        {a.status === 'cancelada' ? (
          <span className="text-sm font-semibold text-rose-600">Cancelada</span>
        ) : (
          <div className="flex gap-2">
            {a.modality === 'virtual' && <button className="rounded-xl bg-brand-700 text-white px-3 py-2 text-sm font-semibold">Entrar a la sesión</button>}
            <button onClick={() => confirm('¿Cancelar esta cita?') && cancelAppointment(a.id)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50">Cancelar</button>
          </div>
        )}
      </li>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Mis citas</h1>
        {appts.length > 0 && <button onClick={() => confirm('¿Borrar todos los datos de la demo?') && resetDemo()} className="text-sm text-slate-500 inline-flex items-center gap-1"><RotateCcw size={14} /> Reiniciar demo</button>}
      </div>
      {appts.length === 0 ? (
        <div className="mt-10 text-center rounded-3xl bg-white border border-slate-200 py-16 px-6">
          <CalendarX size={44} className="mx-auto text-slate-300" />
          <p className="mt-3 font-medium">Todavía no tenés citas agendadas.</p>
          <Link to="/buscar" className="mt-4 inline-block rounded-xl bg-brand-700 text-white px-5 py-2.5 font-semibold">Buscar psicólogos</Link>
        </div>
      ) : (
        <>
          <h2 className="mt-8 mb-3 font-semibold text-slate-500 uppercase text-xs tracking-wide">Próximas</h2>
          <ul className="space-y-3">{upcoming.map((a) => <Row key={a.id} a={a} />)}</ul>
          {upcoming.length === 0 && <p className="text-sm text-slate-500">No hay citas próximas.</p>}
          {past.length > 0 && (
            <>
              <h2 className="mt-10 mb-3 font-semibold text-slate-500 uppercase text-xs tracking-wide">Historial</h2>
              <ul className="space-y-3">{past.map((a) => <Row key={a.id} a={a} />)}</ul>
            </>
          )}
        </>
      )}
    </div>
  )
}

export function Favorites() {
  const ids = useStore((s) => s.favorites)
  const list = ids.map(getById).filter((p) => !!p)
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold">Favoritos</h1>
      {list.length === 0 ? (
        <div className="mt-10 text-center rounded-3xl bg-white border border-slate-200 py-16 px-6">
          <Heart size={44} className="mx-auto text-slate-300" />
          <p className="mt-3 font-medium">Guardá perfiles tocando el corazón para compararlos después.</p>
          <Link to="/buscar" className="mt-4 inline-block rounded-xl bg-brand-700 text-white px-5 py-2.5 font-semibold">Buscar psicólogos</Link>
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{list.map((p) => <PsychologistCard key={p.id} p={p} />)}</div>
          {list.length >= 2 && (
            <div className="mt-10 overflow-x-auto rounded-3xl bg-white border border-slate-200">
              <table className="w-full text-sm">
                <caption className="text-left font-semibold p-5 pb-2 text-base">Comparar</caption>
                <tbody>
                  {([
                    ['Precio', (p) => crc(p.price)],
                    ['Calificación', (p) => `${p.rating} (${p.reviewCount})`],
                    ['Experiencia', (p) => `${p.years} años`],
                    ['Modalidad', (p) => [p.presencial && 'Presencial', p.virtual && 'En línea'].filter(Boolean).join(', ')],
                    ['Ubicación', (p) => `${p.canton}, ${p.province}`],
                    ['Descuento 1ª sesión', (p) => (p.firstSessionDiscount ? 'Sí' : 'No')],
                    ['Idiomas', (p) => p.languages.join(', ')],
                  ] as [string, (p: (typeof list)[number]) => string][]).map(([label, fn]) => (
                    <tr key={label} className="border-t border-slate-100">
                      <th className="text-left font-medium text-slate-500 px-5 py-3 whitespace-nowrap">{label}</th>
                      {list.map((p) => <td key={p.id} className="px-5 py-3">{fn(p)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export function NotFound() {
  return (
    <div className="py-32 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2 text-slate-600">Esta página no existe.</p>
      <Link to="/" className="mt-5 inline-block font-semibold text-brand-700">Volver al inicio</Link>
    </div>
  )
}
