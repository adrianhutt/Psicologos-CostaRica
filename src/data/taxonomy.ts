export const SPECIALTIES = [
  { id: 'ansiedad', label: 'Ansiedad', emoji: '🌀', desc: 'Preocupación constante, ataques de pánico, fobias.' },
  { id: 'depresion', label: 'Depresión', emoji: '🌧️', desc: 'Tristeza persistente, desmotivación, desesperanza.' },
  { id: 'pareja', label: 'Terapia de pareja', emoji: '💞', desc: 'Comunicación, conflictos, infidelidad, separación.' },
  { id: 'familia', label: 'Terapia familiar', emoji: '🏡', desc: 'Dinámicas familiares, crianza, límites.' },
  { id: 'infantil', label: 'Psicología infantil', emoji: '🧸', desc: 'Conducta, emociones y desarrollo en niños.' },
  { id: 'adolescentes', label: 'Adolescentes', emoji: '🎧', desc: 'Identidad, autoestima, relaciones, estudio.' },
  { id: 'tdah', label: 'TDAH', emoji: '⚡', desc: 'Atención, impulsividad, organización.' },
  { id: 'autismo', label: 'Autismo (TEA)', emoji: '🧩', desc: 'Evaluación y acompañamiento en el espectro autista.' },
  { id: 'duelo', label: 'Duelo', emoji: '🕊️', desc: 'Pérdidas, procesos de despedida y cambios vitales.' },
  { id: 'trauma', label: 'Trauma y TEPT', emoji: '🛡️', desc: 'Experiencias traumáticas, abuso, violencia.' },
  { id: 'adicciones', label: 'Adicciones', emoji: '🔗', desc: 'Alcohol, drogas, apuestas, tecnología.' },
  { id: 'alimentacion', label: 'Trastornos alimentarios', emoji: '🍃', desc: 'Anorexia, bulimia, atracones, relación con la comida.' },
  { id: 'autoestima', label: 'Autoestima', emoji: '🌱', desc: 'Inseguridad, autocrítica, confianza personal.' },
  { id: 'estres', label: 'Estrés laboral y burnout', emoji: '💼', desc: 'Agotamiento, carga laboral, decisiones de carrera.' },
  { id: 'lgbtiq', label: 'Diversidad LGBTIQ+', emoji: '🏳️‍🌈', desc: 'Espacio afirmativo para identidad y orientación.' },
  { id: 'sexualidad', label: 'Sexualidad', emoji: '🔥', desc: 'Salud sexual, disfunciones, educación sexual.' },
  { id: 'toc', label: 'TOC', emoji: '🔁', desc: 'Obsesiones, compulsiones, pensamientos intrusivos.' },
  { id: 'sueno', label: 'Problemas de sueño', emoji: '🌙', desc: 'Insomnio, hábitos y ansiedad nocturna.' },
  { id: 'evaluacion', label: 'Evaluación psicológica', emoji: '📋', desc: 'Pruebas, diagnósticos e informes.' },
  { id: 'adultomayor', label: 'Adulto mayor', emoji: '🌻', desc: 'Envejecimiento, memoria, soledad, cuidadores.' },
] as const

export type SpecialtyId = (typeof SPECIALTIES)[number]['id']

export const APPROACHES = [
  { id: 'tcc', label: 'Cognitivo-conductual (TCC)', desc: 'Trabaja la relación entre pensamientos, emociones y conductas con técnicas prácticas y tareas entre sesiones. Tiene mucha evidencia para ansiedad y depresión.' },
  { id: 'act', label: 'Aceptación y compromiso (ACT)', desc: 'Terapia contextual que ayuda a aceptar lo que no se puede controlar y actuar según tus valores.' },
  { id: 'dbt', label: 'Dialéctico-conductual (DBT)', desc: 'Desarrolla habilidades de regulación emocional, tolerancia al malestar y relaciones interpersonales.' },
  { id: 'psicoanalisis', label: 'Psicoanalítica', desc: 'Explora el inconsciente, la historia personal y los patrones que se repiten.' },
  { id: 'humanista', label: 'Humanista / Gestalt', desc: 'Centrada en la persona, en el aquí y ahora y en el crecimiento personal.' },
  { id: 'sistemica', label: 'Sistémica', desc: 'Entiende los problemas dentro de las relaciones y sistemas (familia, pareja).' },
  { id: 'emdr', label: 'EMDR', desc: 'Desensibilización y reprocesamiento por movimientos oculares, usada en trauma.' },
  { id: 'mindfulness', label: 'Mindfulness', desc: 'Atención plena para reducir el estrés y la rumiación.' },
] as const

export type ApproachId = (typeof APPROACHES)[number]['id']

export const POPULATIONS = [
  { id: 'ninos', label: 'Niños' },
  { id: 'adolescentes', label: 'Adolescentes' },
  { id: 'adultos', label: 'Adultos' },
  { id: 'parejas', label: 'Parejas' },
  { id: 'familias', label: 'Familias' },
  { id: 'adultosmayores', label: 'Adultos mayores' },
] as const

export type PopulationId = (typeof POPULATIONS)[number]['id']

export const PROVINCES = ['San José', 'Alajuela', 'Cartago', 'Heredia', 'Guanacaste', 'Puntarenas', 'Limón'] as const
export type Province = (typeof PROVINCES)[number]

export const LANGUAGES = ['Español', 'Inglés', 'Francés', 'Portugués', 'LESCO'] as const

export const specialtyLabel = (id: string) => SPECIALTIES.find((s) => s.id === id)?.label ?? id
export const approachLabel = (id: string) => APPROACHES.find((a) => a.id === id)?.label ?? id
export const populationLabel = (id: string) => POPULATIONS.find((p) => p.id === id)?.label ?? id

/**
 * Verificado el 18 dic 2026 en aquiestoy.cr (Colegio de Profesionales en Psicología) y
 * Child Helpline International (PANI). Revisar periódicamente: los números y horarios cambian.
 */
export const CRISIS_LINES = [
  { name: 'Emergencias', short: 'Emergencias', number: '911', tel: '911', hours: '24 horas, todos los días', desc: 'Si tu vida o la de alguien más está en peligro inmediato.', urgent: true },
  { name: 'Línea Aquí Estoy', short: 'Aquí Estoy', number: '800-2737869', tel: '8002737869', hours: 'L–V 2:00–10:00 p. m. · Sáb 9:00 a. m.–4:00 p. m.', desc: 'Crisis emocional y prevención del suicidio. Gratuita, del Colegio de Psicólogos (800-AQESTOY).', urgent: false },
  { name: 'PANI · Línea 1147', short: 'PANI (niñez)', number: '1147', tel: '1147', hours: 'Gratuita y confidencial', desc: 'Para niñas, niños y adolescentes, o adultos preocupados por una persona menor de edad.', urgent: false },
]

/** Lugares de referencia (coordenadas aproximadas) para ubicar el punto de búsqueda en el mapa. */
export const PLACES: { name: string; lat: number; lng: number }[] = [
  { name: 'San José centro', lat: 9.9325, lng: -84.0795 },
  { name: 'Escazú', lat: 9.9189, lng: -84.1396 },
  { name: 'Santa Ana', lat: 9.9326, lng: -84.1826 },
  { name: 'Rohrmoser / Sabana', lat: 9.9406, lng: -84.1 },
  { name: 'San Pedro (Montes de Oca)', lat: 9.9333, lng: -84.05 },
  { name: 'Curridabat', lat: 9.9137, lng: -84.0349 },
  { name: 'Desamparados', lat: 9.8977, lng: -84.0703 },
  { name: 'Moravia', lat: 9.9614, lng: -84.0486 },
  { name: 'Tibás', lat: 9.9578, lng: -84.0811 },
  { name: 'Coronado', lat: 9.9786, lng: -84.0039 },
  { name: 'Heredia centro', lat: 9.9981, lng: -84.1165 },
  { name: 'Belén', lat: 9.98, lng: -84.183 },
  { name: 'Santo Domingo', lat: 9.9805, lng: -84.0889 },
  { name: 'Barva', lat: 10.0217, lng: -84.1228 },
  { name: 'Alajuela centro', lat: 10.0163, lng: -84.2116 },
  { name: 'Grecia', lat: 10.0731, lng: -84.3119 },
  { name: 'San Ramón', lat: 10.0872, lng: -84.4703 },
  { name: 'Atenas', lat: 9.9786, lng: -84.3786 },
  { name: 'Ciudad Quesada (San Carlos)', lat: 10.3238, lng: -84.4271 },
  { name: 'Upala', lat: 10.8986, lng: -85.0158 },
  { name: 'Cartago centro', lat: 9.8644, lng: -83.9194 },
  { name: 'Tres Ríos', lat: 9.907, lng: -83.986 },
  { name: 'Turrialba', lat: 9.9046, lng: -83.6833 },
  { name: 'Liberia', lat: 10.6346, lng: -85.4377 },
  { name: 'Nicoya', lat: 10.1483, lng: -85.452 },
  { name: 'Tamarindo', lat: 10.2993, lng: -85.8371 },
  { name: 'Puntarenas centro', lat: 9.9763, lng: -84.8384 },
  { name: 'Jacó', lat: 9.6143, lng: -84.6283 },
  { name: 'Quepos', lat: 9.4318, lng: -84.1619 },
  { name: 'Pérez Zeledón', lat: 9.372, lng: -83.7036 },
  { name: 'Golfito', lat: 8.64, lng: -83.182 },
  { name: 'Limón centro', lat: 9.9907, lng: -83.036 },
  { name: 'Guápiles', lat: 10.2166, lng: -83.784 },
  { name: 'Puerto Viejo', lat: 9.6556, lng: -82.7537 },
]
