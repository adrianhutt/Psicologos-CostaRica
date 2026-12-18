import { CalendarPlus } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import EventCard from '../components/EventCard'
import { Chip } from '../components/ui'
import { AUDIENCES, EVENTS, EVENT_KINDS, MODALITY_LABEL } from '../data/events'

export default function Events() {
  const [sp, setSp] = useSearchParams()
  const kind = sp.get('tipo') ?? ''
  const audience = sp.get('para') ?? ''
  const modality = sp.get('modalidad') ?? ''

  const toggle = (key: string, value: string) => {
    const next = new URLSearchParams(sp)
    if (next.get(key) === value) next.delete(key)
    else next.set(key, value)
    setSp(next, { replace: true })
  }

  const list = EVENTS.filter((e) => (!kind || e.kind === kind) && (!audience || e.audience === audience) && (!modality || e.modality === modality))

  return (
    <>
      <section className="bg-gradient-to-b from-brand-100 to-sky-page">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Talleres, cursos y congresos</h1>
          <p className="mt-3 text-lg text-slate-600 max-w-2xl">
            Talleres y grupos de apoyo abiertos a todo público, y formación continua para profesionales en psicología, impartidos por psicólogos de Sereno.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {EVENT_KINDS.map((k) => (
              <Chip key={k.id} active={kind === k.id} onClick={() => toggle('tipo', k.id)}>
                {k.plural} ({EVENTS.filter((e) => e.kind === k.id).length})
              </Chip>
            ))}
            <span className="w-px bg-slate-300 mx-1" />
            {AUDIENCES.map((a) => <Chip key={a.id} active={audience === a.id} onClick={() => toggle('para', a.id)}>{a.label}</Chip>)}
            <span className="w-px bg-slate-300 mx-1" />
            {(Object.keys(MODALITY_LABEL) as (keyof typeof MODALITY_LABEL)[]).map((m) => (
              <Chip key={m} active={modality === m} onClick={() => toggle('modalidad', m)}>{MODALITY_LABEL[m]}</Chip>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <p className="text-sm text-slate-500 mb-5">{list.length} {list.length === 1 ? 'evento próximo' : 'eventos próximos'}</p>
        {list.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {list.map((e) => <EventCard key={e.id} e={e} />)}
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center text-slate-600">
            No hay eventos con esos filtros.{' '}
            <button onClick={() => setSp({}, { replace: true })} className="font-semibold text-brand-700">Ver todos</button>
          </div>
        )}

        <div className="mt-12 rounded-3xl bg-brand-900 text-white p-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2"><CalendarPlus /> ¿Das talleres o cursos?</h2>
            <p className="mt-2 text-brand-100 max-w-xl">Publicalos gratis en tu perfil de Sereno y recibí las inscripciones en tu panel.</p>
          </div>
          <Link to="/profesionales" className="inline-flex items-center rounded-xl bg-sun text-slate-900 px-6 py-3.5 font-semibold">Publicar un evento</Link>
        </div>
        <p className="mt-4 text-xs text-slate-400">Eventos ficticios de demostración.</p>
      </section>
    </>
  )
}
