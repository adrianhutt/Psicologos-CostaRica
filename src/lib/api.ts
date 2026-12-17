import { PSYCHOLOGISTS, nextAvailable, type Psychologist } from '../data/psychologists'
import { km } from './format'

/**
 * Capa de datos. Hoy lee los datos de demostración en memoria;
 * para producción, reemplazar por llamadas a Supabase
 * (p. ej. supabase.from('psychologists').select('*')...).
 */

export type Filters = {
  q: string
  specialty: string
  province: string
  modality: '' | 'presencial' | 'virtual'
  maxPrice: number
  population: string
  approach: string
  gender: '' | 'F' | 'M'
  language: string
  discount: boolean
  insurance: boolean
  thisWeek: boolean
  sort: 'relevance' | 'price' | 'rating' | 'distance' | 'soonest'
}

export const DEFAULT_FILTERS: Filters = {
  q: '', specialty: '', province: '', modality: '', maxPrice: 50000, population: '', approach: '',
  gender: '', language: '', discount: false, insurance: false, thisWeek: false, sort: 'relevance',
}

export const getAll = () => PSYCHOLOGISTS
export const getById = (id: string) => PSYCHOLOGISTS.find((p) => p.id === id)

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export type Origin = { lat: number; lng: number }

/**
 * origin + radiusKm: punto elegido en el mapa. Si hay radio, solo entran los consultorios
 * presenciales dentro de ese radio (salvo que se filtre por "en línea", donde la ubicación no importa).
 */
export function search(f: Filters, me?: Origin | null, radiusKm = 0): Psychologist[] {
  const q = norm(f.q.trim())
  const weekEnd = new Date()
  weekEnd.setDate(weekEnd.getDate() + 7)

  const res = PSYCHOLOGISTS.filter((p) => {
    if (q) {
      const hay = norm([p.name, p.title, p.canton, p.province, p.bio, ...p.specialties, ...p.approaches].join(' '))
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false
    }
    if (f.specialty && !p.specialties.includes(f.specialty as never)) return false
    if (f.province && p.province !== f.province) return false
    if (f.modality === 'presencial' && !p.presencial) return false
    if (f.modality === 'virtual' && !p.virtual) return false
    if (p.price > f.maxPrice) return false
    if (me && radiusKm > 0 && f.modality !== 'virtual' && (!p.presencial || km(me, p) > radiusKm)) return false
    if (f.population && !p.populations.includes(f.population as never)) return false
    if (f.approach && !p.approaches.includes(f.approach as never)) return false
    if (f.gender && p.gender !== f.gender) return false
    if (f.language && !p.languages.includes(f.language)) return false
    if (f.discount && !p.firstSessionDiscount) return false
    if (f.insurance && !p.acceptsInsurance) return false
    if (f.thisWeek) {
      const n = nextAvailable(p)
      if (!n || n.date > weekEnd) return false
    }
    return true
  })

  const score = (p: Psychologist) => p.rating * 10 + Math.log(p.reviewCount) + (p.verified ? 3 : 0) + (f.specialty && p.specialties[0] === f.specialty ? 5 : 0)
  switch (f.sort) {
    case 'price': return res.sort((a, b) => a.price - b.price)
    case 'rating': return res.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    case 'distance': return me ? res.sort((a, b) => km(me, a) - km(me, b)) : res
    case 'soonest': return res.sort((a, b) => (nextAvailable(a)?.date.getTime() ?? 9e15) - (nextAvailable(b)?.date.getTime() ?? 9e15))
    default: return res.sort((a, b) => score(b) - score(a))
  }
}
