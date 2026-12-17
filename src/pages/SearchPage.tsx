import { List, Locate, Map as MapIcon, MapPin, MousePointerClick, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BookingModal from '../components/BookingModal'
import MapView, { type FlyRequest } from '../components/MapView'
import PsychologistCard from '../components/PsychologistCard'
import { Chip } from '../components/ui'
import type { Psychologist } from '../data/psychologists'
import { APPROACHES, LANGUAGES, PLACES, POPULATIONS, PROVINCES, SPECIALTIES } from '../data/taxonomy'
import { DEFAULT_FILTERS, getAll, search, type Filters, type Origin } from '../lib/api'
import { crc, km } from '../lib/format'

const RADII = [5, 10, 25, 50]

/** los 4 consultorios más cercanos a un punto, para encuadrar el mapa sin dejarlo en una zona vacía */
const nearestPoints = (o: Origin): [number, number][] =>
  getAll()
    .filter((p) => p.presencial)
    .sort((a, b) => km(o, a) - km(o, b))
    .slice(0, 4)
    .map((p) => [p.lat, p.lng])

// mapeo entre filtros y parámetros de la URL (para poder compartir búsquedas)
const PARAMS: Record<string, keyof Filters> = {
  q: 'q', especialidad: 'specialty', provincia: 'province', modalidad: 'modality', precio: 'maxPrice', poblacion: 'population',
  enfoque: 'approach', genero: 'gender', idioma: 'language', descuento: 'discount', seguro: 'insurance', semana: 'thisWeek', orden: 'sort',
}

function readFilters(sp: URLSearchParams): Filters {
  const f: Record<string, unknown> = { ...DEFAULT_FILTERS }
  for (const [param, key] of Object.entries(PARAMS)) {
    const v = sp.get(param)
    if (v == null) continue
    const def = DEFAULT_FILTERS[key]
    f[key] = typeof def === 'boolean' ? v === '1' : typeof def === 'number' ? Number(v) : v
  }
  return f as Filters
}

const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) => (
  <label className="block">
    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
      <option value="">Cualquiera</option>
      {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  </label>
)

export default function SearchPage() {
  const [sp, setSp] = useSearchParams()
  const f = useMemo(() => readFilters(sp), [sp])
  // punto de búsqueda en el mapa (vive en la URL: ?lat=&lng=&radio=)
  const origin = useMemo<Origin | null>(() => {
    const lat = sp.get('lat'), lng = sp.get('lng')
    return lat && lng ? { lat: Number(lat), lng: Number(lng) } : null
  }, [sp])
  // radio 0 = sin límite: se ven todos, ordenados del más cercano al más lejano
  const radius = origin ? Number(sp.get('radio') ?? 0) : 0
  const flyReq = (o: Origin, r: number, n: number): FlyRequest => ({ lat: o.lat, lng: o.lng, radius: r, n, near: r > 0 ? undefined : nearestPoints(o) })
  const [fly, setFly] = useState<FlyRequest | null>(() => (origin ? flyReq(origin, radius, 0) : null))
  const flyTo = (o: Origin, r: number) => setFly(flyReq(o, r, Date.now()))
  const [locating, setLocating] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const [view, setView] = useState<'list' | 'map'>('list')
  const [showFilters, setShowFilters] = useState(false)
  const [booking, setBooking] = useState<Psychologist | null>(null)

  const results = useMemo(() => search(f, origin, radius), [f, origin, radius])

  const write = (next: Filters, o: Origin | null, r: number) => {
    const out = new URLSearchParams()
    for (const [param, key] of Object.entries(PARAMS)) {
      const v = next[key]
      if (v === DEFAULT_FILTERS[key]) continue
      out.set(param, typeof v === 'boolean' ? (v ? '1' : '0') : String(v))
    }
    if (o) {
      out.set('lat', o.lat.toFixed(4))
      out.set('lng', o.lng.toFixed(4))
      out.set('radio', String(r))
    }
    setSp(out, { replace: true })
  }
  const update = (patch: Partial<Filters>) => write({ ...f, ...patch }, origin, radius)
  /** mover el punto de búsqueda; `fly` centra el mapa (al tocar/arrastrar no se mueve la vista) */
  const pick = (o: Origin, move = false) => {
    const r = origin ? radius : 0
    write({ ...f, sort: 'distance' }, o, r)
    if (move) flyTo(o, r)
  }
  const setRadius = (r: number) => {
    write(f, origin, r)
    if (origin) flyTo(origin, r)
  }
  const clearOrigin = () => write({ ...f, sort: f.sort === 'distance' ? 'relevance' : f.sort }, null, 0)

  const placeName = useMemo(() => {
    if (!origin) return ''
    const near = [...PLACES].sort((a, b) => km(origin, a) - km(origin, b))[0]
    return km(origin, near) < 8 ? near.name : 'tu punto en el mapa'
  }, [origin])

  const locate = () => {
    setLocating(true)
    const done = (o: Origin) => { setLocating(false); pick(o, true) }
    const fallback = () => done({ lat: 9.9325, lng: -84.0795 }) // San José centro
    if (!navigator.geolocation) return fallback()
    navigator.geolocation.getCurrentPosition((pos) => done({ lat: pos.coords.latitude, lng: pos.coords.longitude }), fallback, { timeout: 6000 })
  }

  const activeCount = Object.keys(PARAMS).filter((k) => sp.has(k) && k !== 'orden' && k !== 'q').length

  const filterPanel = (
    <div className="space-y-4">
      <Select label="Especialidad" value={f.specialty} onChange={(v) => update({ specialty: v })} options={SPECIALTIES.map((s) => ({ v: s.id, l: s.label }))} />
      <Select label="Provincia" value={f.province} onChange={(v) => update({ province: v })} options={PROVINCES.map((p) => ({ v: p, l: p }))} />
      <Select label="Atiende a" value={f.population} onChange={(v) => update({ population: v })} options={POPULATIONS.map((p) => ({ v: p.id, l: p.label }))} />
      <Select label="Enfoque terapéutico" value={f.approach} onChange={(v) => update({ approach: v })} options={APPROACHES.map((a) => ({ v: a.id, l: a.label }))} />
      <Select label="Idioma" value={f.language} onChange={(v) => update({ language: v })} options={LANGUAGES.map((l) => ({ v: l, l }))} />
      <div>
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Género del profesional</span>
        <div className="mt-1 flex gap-2">
          {([['', 'Indiferente'], ['F', 'Mujer'], ['M', 'Hombre']] as const).map(([v, l]) => (
            <Chip key={v} active={f.gender === v} onClick={() => update({ gender: v })}>{l}</Chip>
          ))}
        </div>
      </div>
      <label className="block">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide flex justify-between">Precio máximo <b className="text-slate-800 normal-case">{crc(f.maxPrice)}</b></span>
        <input type="range" min={20000} max={50000} step={1000} value={f.maxPrice} onChange={(e) => update({ maxPrice: Number(e.target.value) })} className="w-full accent-brand-700 mt-2" />
      </label>
      <div className="space-y-2 text-sm">
        {([['discount', 'Descuento en primera sesión'], ['insurance', 'Factura para reintegro de seguro'], ['thisWeek', 'Disponible esta semana']] as const).map(([k, l]) => (
          <label key={k} className="flex items-center gap-2">
            <input type="checkbox" checked={f[k]} onChange={(e) => update({ [k]: e.target.checked })} className="accent-brand-700 w-4 h-4" /> {l}
          </label>
        ))}
      </div>
      {activeCount > 0 && <button onClick={() => setSp({}, { replace: true })} className="text-sm font-semibold text-rose-600">Limpiar filtros</button>}
    </div>
  )

  return (
    <div className="lg:h-[calc(100vh-100px)] flex flex-col">
      {/* barra superior */}
      <div className="bg-white border-b border-slate-200">
        <div className="px-4 sm:px-6 py-3 flex flex-wrap gap-2 items-center">
          <input
            value={f.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Buscar por nombre, tema o lugar…"
            className="flex-1 min-w-48 rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
          <div className="flex gap-1.5 overflow-x-auto">
            {([['', 'Todas'], ['presencial', 'Presencial'], ['virtual', 'En línea']] as const).map(([v, l]) => (
              <Chip key={v} active={f.modality === v} onClick={() => update({ modality: v })}>{l}</Chip>
            ))}
          </div>
          <button onClick={locate} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:border-brand-500">
            <Locate size={16} /> {locating ? 'Ubicando…' : 'Cerca de mí'}
          </button>
          <select value={f.sort} onChange={(e) => update({ sort: e.target.value as Filters['sort'] })} className="rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
            <option value="relevance">Más relevantes</option>
            <option value="rating">Mejor valorados</option>
            <option value="price">Menor precio</option>
            <option value="soonest">Disponibilidad más próxima</option>
            <option value="distance" disabled={!origin}>Más cercanos</option>
          </select>
          <button onClick={() => setShowFilters(true)} className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium">
            <SlidersHorizontal size={16} /> Filtros {activeCount > 0 && `(${activeCount})`}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex">
        {/* filtros escritorio */}
        <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white p-5 overflow-y-auto scrollbar-thin">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><SlidersHorizontal size={16} /> Filtros</h2>
          {filterPanel}
        </aside>

        {/* lista */}
        <div className={`flex-1 min-w-0 overflow-y-auto scrollbar-thin p-4 sm:p-6 ${view === 'map' ? 'hidden md:block' : ''}`}>
          <p className="text-sm text-slate-600 mb-4">
            <b className="text-slate-900">{results.length}</b> {results.length === 1 ? 'psicólogo encontrado' : 'psicólogos encontrados'}
            {f.specialty && <> en <b>{SPECIALTIES.find((s) => s.id === f.specialty)?.label}</b></>}
            {f.province && <> · {f.province}</>}
            {origin && f.modality !== 'virtual' && (
              <> · {radius > 0 ? <>a menos de <b>{radius} km</b> de </> : 'del más cercano al más lejano de '}<b>{placeName}</b></>
            )}
          </p>
          <div className="grid grid-cols-1 gap-4 2xl:grid-cols-2">
            {results.map((p) => (
              <PsychologistCard key={p.id} p={p} active={hover === p.id} onHover={setHover} me={origin} onBook={setBooking} />
            ))}
          </div>
          {results.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <p className="text-lg font-medium text-slate-700">No encontramos resultados con esos filtros</p>
              {origin && radius > 0 && (
                <button onClick={() => setRadius(0)} className="mt-3 mr-4 font-semibold text-brand-700">Ver todos, del más cercano al más lejano</button>
              )}
              {origin && radius > 0 && radius < 50 && (
                <button onClick={() => setRadius(RADII.find((r) => r > radius) ?? 50)} className="mt-3 mr-4 font-semibold text-brand-700">
                  Ampliar el radio a {RADII.find((r) => r > radius) ?? 50} km
                </button>
              )}
              <button onClick={() => setSp({}, { replace: true })} className="mt-3 font-semibold text-brand-700">Limpiar filtros</button>
            </div>
          )}
        </div>

        {/* mapa */}
        <div className={`md:w-[42%] xl:w-[38%] shrink-0 ${view === 'map' ? 'fixed inset-0 top-[100px] z-[400] md:static' : 'hidden md:block'}`}>
          <div className="relative h-full">
            <MapView key={view} items={results} activeId={hover} onHover={setHover} origin={origin} radius={radius} onPick={(o) => pick(o)} fly={fly} />

            {/* panel de zona de búsqueda */}
            <div className="absolute top-3 left-14 right-3 z-[500] flex justify-end pointer-events-none">
              <div className="pointer-events-auto w-full max-w-sm rounded-2xl bg-white/95 backdrop-blur shadow-lg border border-brand-100 p-3 space-y-2.5">
                <label className="flex items-center gap-2">
                  <MapPin size={18} className="text-brand-600 shrink-0" />
                  <select
                    value=""
                    onChange={(e) => { const pl = PLACES[Number(e.target.value)]; if (pl) pick(pl, true) }}
                    className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
                  >
                    <option value="">{origin ? `📍 ${placeName}` : 'Ir a un lugar…'}</option>
                    {PLACES.map((pl, i) => <option key={pl.name} value={i}>{pl.name}</option>)}
                  </select>
                  {origin && (
                    <button onClick={clearOrigin} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500" aria-label="Quitar zona de búsqueda" title="Quitar zona">
                      <X size={16} />
                    </button>
                  )}
                </label>
                {origin ? (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs text-slate-500 mr-1">Mostrar:</span>
                    <Chip active={radius === 0} onClick={() => setRadius(0)}>Todos</Chip>
                    {RADII.map((r) => <Chip key={r} active={radius === r} onClick={() => setRadius(r)}>a {r} km</Chip>)}
                  </div>
                ) : (
                  <p className="text-xs text-slate-600 flex items-center gap-1.5">
                    <MousePointerClick size={14} className="text-brand-600 shrink-0" /> Tocá el mapa y te mostramos primero a los psicólogos más cercanos a ese punto.
                  </p>
                )}
                {origin && <p className="text-[11px] text-slate-500">Ordenados del más cercano al más lejano. Arrastrá el punto azul o tocá otro lugar para moverlo.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* toggle móvil */}
      <button
        onClick={() => { setView(view === 'list' ? 'map' : 'list'); if (origin) flyTo(origin, radius) }}
        className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-[450] inline-flex items-center gap-2 rounded-full bg-brand-900 text-white px-5 py-3 font-semibold shadow-xl"
      >
        {view === 'list' ? <><MapIcon size={18} /> Ver mapa</> : <><List size={18} /> Ver lista</>}
      </button>

      {/* filtros móvil */}
      {showFilters && (
        <div className="fixed inset-0 z-[1000] bg-slate-900/50 lg:hidden" onClick={() => setShowFilters(false)}>
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white p-5 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold">Filtros</h2>
              <button onClick={() => setShowFilters(false)} aria-label="Cerrar"><X /></button>
            </div>
            {filterPanel}
            <button onClick={() => setShowFilters(false)} className="mt-6 w-full rounded-xl bg-brand-700 text-white py-3 font-semibold">Ver {results.length} resultados</button>
          </div>
        </div>
      )}

      {booking && <BookingModal key={booking.id} p={booking} open onClose={() => setBooking(null)} />}
    </div>
  )
}
