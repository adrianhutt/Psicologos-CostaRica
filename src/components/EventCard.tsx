import { CalendarDays, CheckCircle2, Clock, GraduationCap, MapPin, Monitor, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MODALITY_LABEL, kindLabel, type PsyEvent } from '../data/events'
import { getById } from '../lib/api'
import { crc, fmtDate } from '../lib/format'
import { registerForEvent, useStore } from '../lib/store'
import { Avatar, Modal } from './ui'

const KIND_STYLE = {
  taller: 'bg-emerald-50 text-emerald-800',
  curso: 'bg-violet-50 text-violet-800',
  congreso: 'bg-amber-50 text-amber-800',
} as const

export default function EventCard({ e, hideOrganizer }: { e: PsyEvent; hideOrganizer?: boolean }) {
  const registered = useStore((s) => s.registrations.some((r) => r.eventId === e.id))
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const org = e.organizerId ? getById(e.organizerId) : undefined
  const left = Math.max(0, e.seatsLeft - (registered ? 1 : 0))
  const full = left === 0 && !registered

  return (
    <article className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col">
      <div className="flex items-center gap-2 flex-wrap text-xs font-semibold">
        <span className={`rounded-full px-2.5 py-1 ${KIND_STYLE[e.kind]}`}>{kindLabel(e.kind)}</span>
        <span className="rounded-full px-2.5 py-1 bg-slate-100 text-slate-700">{e.audience === 'publico' ? 'Todo público' : 'Profesionales'}</span>
        {e.hours && <span className="rounded-full px-2.5 py-1 bg-sky-50 text-sky-800 inline-flex items-center gap-1"><GraduationCap size={12} /> {e.hours} h de capacitación</span>}
      </div>
      <h3 className="mt-3 text-lg font-semibold text-slate-900">{e.title}</h3>
      <p className="mt-2 text-sm text-slate-600 line-clamp-3">{e.desc}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
        <li className="flex items-center gap-2"><CalendarDays size={15} className="text-slate-400 shrink-0" /> <span className="first-letter:uppercase">{fmtDate(e.date)}</span></li>
        <li className="flex items-center gap-2"><Clock size={15} className="text-slate-400 shrink-0" /> {e.schedule}</li>
        <li className="flex items-center gap-2">
          {e.modality === 'virtual' ? <Monitor size={15} className="text-slate-400 shrink-0" /> : <MapPin size={15} className="text-slate-400 shrink-0" />}
          {MODALITY_LABEL[e.modality]} · {e.place}
        </li>
        <li className="flex items-center gap-2"><Users size={15} className="text-slate-400 shrink-0" /> {left === 0 ? 'Cupo lleno' : `Quedan ${left} de ${e.seats} cupos`}</li>
      </ul>

      {!hideOrganizer && (
        <div className="mt-4 flex items-center gap-2 text-sm">
          {org ? (
            <Link to={`/psicologo/${org.id}`} className="flex items-center gap-2 hover:text-brand-700">
              <Avatar p={org} size={32} round /> <span>Imparte <b>{org.name}</b></span>
            </Link>
          ) : (
            <span className="text-slate-600">Organiza <b>{e.organizer}</b></span>
          )}
        </div>
      )}

      <div className="mt-auto pt-5 flex items-center justify-between gap-3">
        <div className="text-lg font-bold">{e.price === 0 ? 'Gratis' : crc(e.price)}</div>
        {registered ? (
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 text-brand-800 px-4 py-2 text-sm font-semibold"><CheckCircle2 size={16} /> Inscrito/a</span>
        ) : (
          <button disabled={full} onClick={() => { setDone(false); setOpen(true) }} className="rounded-xl bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 text-white px-4 py-2 text-sm font-semibold">
            {full ? 'Sin cupo' : 'Inscribirme'}
          </button>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div className="p-6">
          {done ? (
            <div className="text-center py-6">
              <CheckCircle2 size={44} className="mx-auto text-brand-600" />
              <h3 className="mt-3 text-lg font-bold">¡Listo, quedaste inscrito/a!</h3>
              <p className="text-slate-600 text-sm mt-1">Te enviaríamos los detalles de “{e.title}” por correo (demo).</p>
              <button onClick={() => setOpen(false)} className="mt-5 rounded-xl bg-brand-700 text-white px-5 py-2.5 font-semibold">Cerrar</button>
            </div>
          ) : (
            <form
              onSubmit={(ev) => {
                ev.preventDefault()
                const f = new FormData(ev.currentTarget)
                registerForEvent({ eventId: e.id, name: String(f.get('name')), email: String(f.get('email')) })
                setDone(true)
              }}
              className="space-y-3"
            >
              <p className="text-xs font-semibold text-brand-700 uppercase tracking-wide">{kindLabel(e.kind)} · {e.price === 0 ? 'Gratis' : crc(e.price)}</p>
              <h3 className="text-lg font-bold">{e.title}</h3>
              <p className="text-sm text-slate-500 first-letter:uppercase">{fmtDate(e.date)} · {e.schedule}</p>
              <input required name="name" placeholder="Tu nombre" className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              <input required name="email" type="email" placeholder="Tu correo" className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              {e.audience === 'profesionales' && <input name="license" placeholder="Código del Colegio (opcional)" className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />}
              <button className="w-full rounded-xl bg-brand-700 text-white py-3 font-semibold">Confirmar inscripción</button>
              <p className="text-xs text-slate-400 text-center">Demo: no se cobra ni se envía nada.</p>
            </form>
          )}
        </div>
      </Modal>
    </article>
  )
}
