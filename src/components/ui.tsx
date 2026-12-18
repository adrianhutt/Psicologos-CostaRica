import { BadgeCheck, Heart, Star } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { initials, type Psychologist } from '../data/psychologists'
import { toggleFavorite, useStore } from '../lib/store'
import { parseVideo } from '../lib/video'

export function Avatar({ p, size = 64, round }: { p: Psychologist; size?: number; round?: boolean }) {
  const [broken, setBroken] = useState(false)
  const shape = round ? 'rounded-full' : 'rounded-2xl'
  if (!broken)
    return (
      <img
        src={p.photo}
        alt={`Foto de ${p.name}`}
        loading="lazy"
        onError={() => setBroken(true)}
        className={`shrink-0 ${shape} object-cover bg-brand-100 shadow-sm ring-2 ring-white`}
        style={{ width: size, height: size }}
      />
    )
  return (
    <div
      className={`shrink-0 ${shape} grid place-items-center font-semibold text-white shadow-sm`}
      style={{ width: size, height: size, fontSize: size * 0.34, background: `linear-gradient(135deg, ${p.color}, ${p.color}bb)` }}
      aria-hidden
    >
      {initials(p.name)}
    </div>
  )
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'} />
      ))}
    </span>
  )
}

export function Verified({ className = '' }: { className?: string }) {
  return (
    <span title="Identidad y colegiatura verificadas (demo)" className={`inline-flex items-center gap-1 text-brand-700 ${className}`}>
      <BadgeCheck size={16} className="fill-brand-100" />
    </span>
  )
}

export function Chip({ children, active, onClick, tone = 'default' }: { children: ReactNode; active?: boolean; onClick?: () => void; tone?: 'default' | 'soft' }) {
  const base = 'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition whitespace-nowrap'
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={`${base} border ${active ? 'bg-brand-700 border-brand-700 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-brand-500'}`}>
        {children}
      </button>
    )
  return <span className={`${base} ${tone === 'soft' ? 'bg-brand-50 text-brand-800' : 'bg-slate-100 text-slate-700'}`}>{children}</span>
}

export function FavButton({ id, className = '' }: { id: string; className?: string }) {
  const fav = useStore((s) => s.favorites.includes(id))
  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(id) }}
      className={`grid place-items-center rounded-full w-9 h-9 bg-white/90 border border-slate-200 hover:scale-105 transition ${className}`}
      aria-label={fav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      aria-pressed={fav}
    >
      <Heart size={18} className={fav ? 'fill-rose-500 text-rose-500' : 'text-slate-500'} />
    </button>
  )
}

export function Section({ title, subtitle, children, id }: { title: string; subtitle?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h2>
      {subtitle && <p className="mt-2 text-slate-600 max-w-2xl">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

export function Modal({ open, onClose, children, wide }: { open: boolean; onClose: () => void; children: ReactNode; wide?: boolean }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center bg-slate-900/50 p-0 sm:p-4" onClick={onClose} role="dialog" aria-modal>
      <div className={`w-full ${wide ? 'sm:max-w-2xl' : 'sm:max-w-lg'} max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl`} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}

/** Video de presentación del profesional (o null si el enlace no es válido). */
export function VideoPlayer({ url, title }: { url: string; title: string }) {
  const v = parseVideo(url)
  if (!v) return null
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-slate-900">
      {v.kind === 'iframe' ? (
        <iframe
          src={v.src}
          title={title}
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <video src={v.src} controls preload="metadata" className="h-full w-full" aria-label={title} />
      )}
    </div>
  )
}
