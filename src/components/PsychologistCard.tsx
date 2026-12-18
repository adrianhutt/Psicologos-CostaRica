import { CalendarClock, MapPin, Monitor, PlayCircle, Tag, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { nextAvailable, type Psychologist } from '../data/psychologists'
import { specialtyLabel } from '../data/taxonomy'
import { crc, km, relativeDay } from '../lib/format'
import { useStore } from '../lib/store'
import { Avatar, Chip, FavButton, Stars, Verified } from './ui'

export default function PsychologistCard({
  p,
  active,
  onHover,
  me,
  onBook,
}: {
  p: Psychologist
  active?: boolean
  onHover?: (id: string | null) => void
  me?: { lat: number; lng: number } | null
  onBook?: (p: Psychologist) => void
}) {
  const next = nextAvailable(p)
  const hasVideo = useStore((s) => !!s.videos[p.id])
  return (
    <article
      onMouseEnter={() => onHover?.(p.id)}
      onMouseLeave={() => onHover?.(null)}
      className={`relative min-w-0 rounded-2xl bg-white border p-4 sm:p-5 transition ${active ? 'border-brand-500 shadow-lg shadow-brand-500/10' : 'border-slate-200 hover:shadow-md'}`}
    >
      <FavButton id={p.id} className="absolute top-4 right-4" />
      <Link to={`/psicologo/${p.id}`} className="flex gap-4">
        <Avatar p={p} size={72} />
        <div className="min-w-0 pr-10">
          <h3 className="font-semibold text-slate-900 flex items-center gap-1">
            <span className="truncate">{p.name}</span>
            {p.verified && <Verified />}
          </h3>
          <p className="text-sm text-slate-600">{p.title}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm whitespace-nowrap">
            <Stars value={p.rating} />
            <span className="font-medium">{p.rating}</span>
            <span className="text-slate-500">({p.reviewCount} opiniones)</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Users size={13} /> {p.stats.patients.toLocaleString('es-CR')} personas atendidas</span>
            {hasVideo && <span className="flex items-center gap-1 font-semibold text-brand-700"><PlayCircle size={13} /> Video</span>}
          </div>
        </div>
      </Link>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {p.specialties.slice(0, 4).map((s) => (
          <Chip key={s} tone="soft">{specialtyLabel(s)}</Chip>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-y-1.5 gap-x-5 text-sm text-slate-600">
        <span className="flex items-center gap-1.5">
          <MapPin size={15} className="shrink-0 text-slate-400" />
          {p.presencial ? `${p.canton}, ${p.province}` : 'Solo en línea'}
          {me && p.presencial && <b className="text-slate-800">· {km(me, p).toFixed(1)} km</b>}
        </span>
        <span className="flex items-center gap-1.5">
          <Monitor size={15} className="shrink-0 text-slate-400" />
          {[p.presencial && 'Presencial', p.virtual && 'En línea'].filter(Boolean).join(' · ')}
        </span>
        <span className="flex items-center gap-1.5">
          <Tag size={15} className="shrink-0 text-slate-400" />
          <span><b className="text-slate-900">{crc(p.price)}</b> / sesión</span>
        </span>
        {next && (
          <span className="flex items-center gap-1.5 text-brand-700">
            <CalendarClock size={15} className="shrink-0" />
            {relativeDay(next.date)}, {next.slot}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {p.firstSessionDiscount && <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded-lg whitespace-nowrap">20% off 1ª sesión</span>}
        <div className="ml-auto flex gap-2">
          <Link to={`/psicologo/${p.id}`} className="whitespace-nowrap px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50">
            Ver perfil
          </Link>
          {onBook && (
            <button onClick={() => onBook(p)} className="px-3 py-2 rounded-xl text-sm font-semibold bg-brand-700 text-white hover:bg-brand-800">
              Agendar
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
