export const crc = (n: number) => '₡' + n.toLocaleString('es-CR').replace(/\s/g, '.')

export const fmtDate = (d: Date | string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) =>
  new Date(d).toLocaleDateString('es-CR', opts)

export const fmtShort = (d: Date | string) => new Date(d).toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric' })

export function relativeDay(d: Date) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((d.getTime() - today.getTime()) / 86400000)
  if (diff === 0) return 'Hoy'
  if (diff === 1) return 'Mañana'
  return fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' })
}

export function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const x = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(x))
}
