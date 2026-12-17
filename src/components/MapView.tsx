import L from 'leaflet'
import { useEffect, useMemo } from 'react'
import { Circle, MapContainer, Marker, Popup, TileLayer, Tooltip, useMap, useMapEvents } from 'react-leaflet'
import { Link } from 'react-router-dom'
import type { Psychologist } from '../data/psychologists'
import type { Origin } from '../lib/api'
import { crc, km } from '../lib/format'

const CR_CENTER: [number, number] = [9.93, -84.08]

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

const pinIcon = (p: Psychologist, active: boolean) =>
  L.divIcon({
    className: '',
    html: `<div class="pin-photo ${active ? 'active' : ''}"><img src="${esc(p.photo)}" alt="" onerror="this.style.display='none'"/><span>₡${Math.round(p.price / 1000)}k</span></div>`,
    iconSize: [44, 56],
    iconAnchor: [22, 50],
    popupAnchor: [0, -46],
  })

const originIcon = L.divIcon({ className: '', html: '<div class="pin-origin"></div>', iconSize: [26, 26], iconAnchor: [13, 13] })

/** Ajusta la vista a los resultados (solo cuando no hay un punto de búsqueda elegido). */
function FitResults({ items, enabled }: { items: Psychologist[]; enabled: boolean }) {
  const map = useMap()
  const key = items.map((p) => p.id).join(',')
  useEffect(() => {
    if (!enabled) return
    const pts: [number, number][] = items.map((p) => [p.lat, p.lng])
    if (pts.length === 0) map.setView(CR_CENTER, 8)
    else if (pts.length === 1) map.setView(pts[0], 13)
    else map.fitBounds(L.latLngBounds(pts), { padding: [50, 50], maxZoom: 13 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled])
  return null
}

/** Pedido explícito de mover la vista (elegir lugar, "cerca de mí", cambiar radio). Lleva sus propias coordenadas. */
export type FlyRequest = Origin & { radius: number; n: number; /** sin radio: puntos a incluir en la vista (los más cercanos) */ near?: [number, number][] }

function FlyToOrigin({ fly }: { fly?: FlyRequest | null }) {
  const map = useMap()
  useEffect(() => {
    if (!fly) return
    // espacio arriba para el panel de búsqueda que flota sobre el mapa
    const pad = { paddingTopLeft: [50, 190] as [number, number], paddingBottomRight: [50, 50] as [number, number] }
    if (fly.radius > 0) map.fitBounds(L.latLng(fly.lat, fly.lng).toBounds(fly.radius * 2000), pad)
    else if (fly.near?.length) map.fitBounds(L.latLngBounds([[fly.lat, fly.lng], ...fly.near]), { ...pad, maxZoom: 13 })
    else map.setView([fly.lat, fly.lng], 12)
  }, [fly, map])
  return null
}

/** Leaflet calcula su tamaño al montar; si el contenedor estaba oculto (vista móvil), hay que recalcularlo. */
function AutoResize() {
  const map = useMap()
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize())
    ro.observe(map.getContainer())
    return () => ro.disconnect()
  }, [map])
  return null
}

function ClickToPick({ onPick }: { onPick: (o: Origin) => void }) {
  useMapEvents({ click: (e) => onPick({ lat: e.latlng.lat, lng: e.latlng.lng }) })
  return null
}

export default function MapView({
  items,
  activeId,
  onHover,
  origin,
  radius = 0,
  onPick,
  fly,
  zoom,
  className = 'h-full w-full',
}: {
  items: Psychologist[]
  activeId?: string | null
  onHover?: (id: string | null) => void
  /** punto de búsqueda (arrastrable si hay onPick) */
  origin?: Origin | null
  radius?: number
  /** si se pasa, tocar el mapa o arrastrar el punto elige una nueva ubicación */
  onPick?: (o: Origin) => void
  fly?: FlyRequest | null
  zoom?: number
  className?: string
}) {
  const shown = useMemo(() => items.filter((p) => p.presencial), [items])
  const center: [number, number] = items.length === 1 ? [items[0].lat, items[0].lng] : CR_CENTER
  return (
    <MapContainer center={center} zoom={zoom ?? 9} scrollWheelZoom className={className}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {!zoom && <FitResults items={shown} enabled={!origin} />}
      <FlyToOrigin fly={fly} />
      <AutoResize />
      {onPick && <ClickToPick onPick={onPick} />}

      {origin && radius > 0 && (
        <Circle
          center={[origin.lat, origin.lng]}
          radius={radius * 1000}
          pathOptions={{ color: '#0284c7', weight: 2, fillColor: '#38bdf8', fillOpacity: 0.12, dashArray: '6 6' }}
          interactive={false}
        />
      )}
      {origin && (
        <Marker
          position={[origin.lat, origin.lng]}
          icon={originIcon}
          draggable={!!onPick}
          zIndexOffset={2000}
          eventHandlers={{
            dragend: (e) => {
              const ll = (e.target as L.Marker).getLatLng()
              onPick?.({ lat: ll.lat, lng: ll.lng })
            },
          }}
        >
          {onPick && <Tooltip permanent direction="top" offset={[0, -14]} className="origin-tip">Arrastrame</Tooltip>}
        </Marker>
      )}

      {shown.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={pinIcon(p, activeId === p.id)}
          zIndexOffset={activeId === p.id ? 1000 : 0}
          eventHandlers={{ mouseover: () => onHover?.(p.id), mouseout: () => onHover?.(null) }}
        >
          <Popup>
            <div className="flex gap-3 items-center min-w-52">
              <img src={p.photo} alt="" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold text-slate-900 leading-tight">{p.name}</div>
                <div className="text-xs text-slate-500">{p.title} · {p.canton}</div>
                <div className="text-xs mt-0.5">
                  ⭐ {p.rating} · {crc(p.price)}
                  {origin && <> · {km(origin, p).toFixed(1)} km</>}
                </div>
                <Link to={`/psicologo/${p.id}`} className="mt-1 inline-block text-xs font-semibold text-brand-700">Ver perfil →</Link>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
