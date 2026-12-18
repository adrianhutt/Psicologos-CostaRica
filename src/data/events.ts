import type { SpecialtyId } from './taxonomy'

/**
 * DATOS DE DEMOSTRACIÓN: talleres, cursos y congresos ficticios.
 * En producción, tabla `events` (cada profesional publica los suyos desde el panel).
 */

export type EventKind = 'taller' | 'curso' | 'congreso'
export type Audience = 'publico' | 'profesionales'

export type PsyEvent = {
  id: string
  kind: EventKind
  title: string
  audience: Audience
  modality: 'presencial' | 'virtual' | 'hibrido'
  date: Date
  schedule: string
  /** Horas de capacitación (para cursos y congresos dirigidos a profesionales). */
  hours?: number
  place: string
  price: number // 0 = gratis
  seats: number
  seatsLeft: number
  /** Profesional de Sereno que lo imparte; si no hay, se muestra `organizer`. */
  organizerId?: string
  organizer?: string
  specialty?: SpecialtyId
  desc: string
}

export const EVENT_KINDS: { id: EventKind; label: string; plural: string }[] = [
  { id: 'taller', label: 'Taller', plural: 'Talleres' },
  { id: 'curso', label: 'Curso', plural: 'Cursos' },
  { id: 'congreso', label: 'Congreso', plural: 'Congresos' },
]
export const kindLabel = (k: EventKind) => EVENT_KINDS.find((x) => x.id === k)!.label

export const AUDIENCES: { id: Audience; label: string }[] = [
  { id: 'publico', label: 'Para todo público' },
  { id: 'profesionales', label: 'Para profesionales' },
]

export const MODALITY_LABEL = { presencial: 'Presencial', virtual: 'En línea', hibrido: 'Híbrido' } as const

/** inDays: a partir de hoy; weekday: el evento cae en el siguiente día de la semana indicado (0 = domingo). */
type Seed = Omit<PsyEvent, 'date'> & { inDays: number; weekday: number }

const SEEDS: Seed[] = [
  {
    id: 'ansiedad-herramientas', weekday: 4, kind: 'taller', title: 'Herramientas prácticas para manejar la ansiedad', audience: 'publico', modality: 'virtual',
    inDays: 6, schedule: '7:00–9:00 p. m.', place: 'Zoom', price: 8000, seats: 40, seatsLeft: 12,
    organizerId: 'mariana-solis-quesada', specialty: 'ansiedad',
    desc: 'Taller vivencial para entender qué le pasa al cuerpo con la ansiedad y practicar técnicas de respiración, reestructuración de pensamientos y exposición gradual que podés usar al día siguiente.',
  },
  {
    id: 'crianza-tdah', weekday: 6, kind: 'taller', title: 'Crianza y TDAH: rutinas que sí funcionan', audience: 'publico', modality: 'presencial',
    inDays: 10, schedule: '9:00 a. m.–12:00 m. d.', place: 'Centro Médico Heredia, piso 2', price: 12000, seats: 20, seatsLeft: 5,
    organizerId: 'daniela-rojas-campos', specialty: 'tdah',
    desc: 'Para madres, padres y personas cuidadoras de niños con TDAH. Armamos juntos un sistema de rutinas, refuerzos y comunicación con la escuela.',
  },
  {
    id: 'duelo-grupo', weekday: 2, kind: 'taller', title: 'Grupo de apoyo en duelo (6 encuentros)', audience: 'publico', modality: 'presencial',
    inDays: 13, schedule: '6:00–7:30 p. m.', place: 'Cartago centro', price: 30000, seats: 12, seatsLeft: 4,
    organizerId: 'valeria-mendez-ulate', specialty: 'duelo',
    desc: 'Un espacio grupal, pequeño y confidencial, para atravesar la pérdida de un ser querido acompañado de otras personas que están viviendo algo parecido.',
  },
  {
    id: 'burnout-empresas', weekday: 3, kind: 'taller', title: 'Burnout: prevenirlo antes de que te apague', audience: 'publico', modality: 'hibrido',
    inDays: 17, schedule: '12:00–1:30 p. m.', place: 'Belén y en línea', price: 0, seats: 80, seatsLeft: 41,
    organizerId: 'ricardo-alvarado-perez', specialty: 'estres',
    desc: 'Charla-taller gratuita sobre señales tempranas de agotamiento, límites laborales y recuperación de energía, con ejercicios de ACT y mindfulness.',
  },
  {
    id: 'parejas-comunicacion', weekday: 6, kind: 'taller', title: 'Comunicación en pareja: discutir sin herirse', audience: 'publico', modality: 'presencial',
    inDays: 24, schedule: '2:00–5:00 p. m.', place: 'San Pedro, Montes de Oca', price: 25000, seats: 16, seatsLeft: 9,
    organizerId: 'andres-villalobos-mora', specialty: 'pareja',
    desc: 'Taller para parejas (se inscribe la pareja, el precio es por las dos personas). Practicamos escucha activa, pedidos claros y reparación después de un conflicto.',
  },
  {
    id: 'adolescentes-emociones', weekday: 1, kind: 'taller', title: 'Emociones intensas en la adolescencia (habilidades DBT)', audience: 'publico', modality: 'virtual',
    inDays: 31, schedule: '4 lunes · 5:00–6:30 p. m.', place: 'Zoom', price: 35000, seats: 15, seatsLeft: 15,
    organizerId: 'sofia-herrera-jimenez', specialty: 'adolescentes',
    desc: 'Grupo de habilidades para adolescentes de 14 a 18 años: regulación emocional, tolerancia al malestar y relaciones. Incluye una sesión informativa para familias.',
  },
  {
    id: 'curso-emdr-intro', weekday: 6, kind: 'curso', title: 'Introducción al trabajo con trauma y EMDR', audience: 'profesionales', modality: 'hibrido',
    inDays: 20, schedule: '3 sábados · 8:00 a. m.–4:00 p. m.', hours: 24, place: 'Cartago y en línea', price: 180000, seats: 30, seatsLeft: 11,
    organizerId: 'valeria-mendez-ulate', specialty: 'trauma',
    desc: 'Curso teórico-práctico sobre evaluación del trauma, estabilización y fundamentos del protocolo EMDR. No sustituye la certificación oficial en EMDR. Incluye supervisión de casos en grupo pequeño.',
  },
  {
    id: 'curso-evaluacion-tea', weekday: 5, kind: 'curso', title: 'Evaluación neuropsicológica en niñez: TDAH y TEA', audience: 'profesionales', modality: 'presencial',
    inDays: 27, schedule: '4 viernes · 1:00–5:00 p. m.', hours: 16, place: 'Rohrmoser, San José', price: 140000, seats: 20, seatsLeft: 7,
    organizerId: 'carolina-zuniga-leiva', specialty: 'evaluacion',
    desc: 'Selección de pruebas, interpretación integrada y redacción de informes claros para familias, escuelas y equipos médicos.',
  },
  {
    id: 'curso-afirmativo', weekday: 2, kind: 'curso', title: 'Práctica clínica afirmativa con personas LGBTIQ+', audience: 'profesionales', modality: 'virtual',
    inDays: 38, schedule: '6 martes · 7:00–9:00 p. m.', hours: 12, place: 'Zoom', price: 85000, seats: 50, seatsLeft: 33,
    organizerId: 'jonathan-castro-vargas', specialty: 'lgbtiq',
    desc: 'Marco ético, lenguaje, salida del clóset, identidad de género y trabajo con familias. Con análisis de casos y bibliografía actualizada.',
  },
  {
    id: 'curso-adicciones', weekday: 4, kind: 'curso', title: 'Prevención de recaídas en adicciones', audience: 'profesionales', modality: 'virtual',
    inDays: 45, schedule: '5 jueves · 6:00–8:00 p. m.', hours: 10, place: 'Zoom', price: 70000, seats: 40, seatsLeft: 26,
    organizerId: 'esteban-chaves-araya', specialty: 'adicciones',
    desc: 'Modelo de prevención de recaídas, entrevista motivacional y ACT aplicados a alcohol, sustancias y apuestas.',
  },
  {
    id: 'congreso-clinica', weekday: 4, kind: 'congreso', title: 'Encuentro Sereno de Psicología Clínica 2027', audience: 'profesionales', modality: 'hibrido',
    inDays: 58, schedule: '2 días · 8:00 a. m.–5:00 p. m.', hours: 16, place: 'San José y transmisión en vivo', price: 95000, seats: 300, seatsLeft: 142,
    organizer: 'Sereno (evento de demostración)',
    desc: 'Dos días de conferencias, mesas redondas y talleres simultáneos sobre ansiedad, trauma, terapia de pareja y salud mental digital, con profesionales de todo el país.',
  },
  {
    id: 'congreso-infancia', weekday: 3, kind: 'congreso', title: 'Jornadas de Salud Mental Infantil y Adolescente', audience: 'profesionales', modality: 'presencial',
    inDays: 86, schedule: '3 días · 8:30 a. m.–4:30 p. m.', hours: 20, place: 'Heredia', price: 75000, seats: 200, seatsLeft: 118,
    organizer: 'Red de profesionales de Sereno (demostración)',
    desc: 'Evaluación, intervención temprana, trabajo con escuelas y familias, y abordaje de autolesiones en adolescentes. Con espacio para presentar casos y pósteres.',
  },
]

function nextWeekday(inDays: number, weekday: number) {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + inDays)
  while (d.getDay() !== weekday) d.setDate(d.getDate() + 1)
  return d
}

export const EVENTS: PsyEvent[] = SEEDS.map(({ inDays, weekday, ...e }) => ({ ...e, date: nextWeekday(inDays, weekday) })).sort((a, b) => a.date.getTime() - b.date.getTime())

export const eventsBy = (psychologistId: string) => EVENTS.filter((e) => e.organizerId === psychologistId)
