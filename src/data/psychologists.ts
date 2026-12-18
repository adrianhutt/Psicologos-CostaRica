import type { ApproachId, PopulationId, Province, SpecialtyId } from './taxonomy'

/**
 * DATOS DE DEMOSTRACIÓN — todos los perfiles son ficticios.
 * Cuando se conecte Supabase, este archivo se reemplaza por la tabla `psychologists`
 * (ver src/lib/api.ts, que es el único lugar que lo consume).
 */

export type Review = {
  id: string
  author: string
  date: string // ISO
  rating: number
  text: string
  tags: string[]
}

export type Psychologist = {
  id: string
  name: string
  title: string
  gender: 'F' | 'M'
  province: Province
  canton: string
  address: string
  lat: number
  lng: number
  specialties: SpecialtyId[]
  approaches: ApproachId[]
  populations: PopulationId[]
  languages: string[]
  presencial: boolean
  virtual: boolean
  price: number // colones por sesión individual
  sessionMinutes: number
  firstSessionDiscount: boolean
  acceptsInsurance: boolean
  years: number
  license: string
  verified: boolean
  bio: string
  quote: string
  education: { degree: string; school: string; year: number }[]
  rating: number
  reviewCount: number
  reviews: Review[]
  responseHours: number
  color: string
  /** Foto de referencia (demo). En producción, la sube cada profesional. */
  photo: string
  /**
   * Trayectoria en la plataforma (demo). En producción se cuenta a partir de las citas:
   * personas distintas atendidas, procesos que el profesional cerró con alta y sesiones realizadas.
   */
  stats: { patients: number; completed: number; sessions: number }
}

type Base = Omit<Psychologist, 'id' | 'reviews' | 'rating' | 'reviewCount' | 'color' | 'photo' | 'stats' | 'license' | 'verified' | 'education' | 'responseHours' | 'sessionMinutes'> & {
  degree: string
  school: string
}

const BASES: Base[] = [
  {
    name: 'Mariana Solís Quesada', title: 'Psicóloga clínica', gender: 'F', province: 'San José', canton: 'Escazú',
    address: 'Plaza Itskatzú, consultorio 12, Escazú', lat: 9.9189, lng: -84.1396,
    specialties: ['ansiedad', 'depresion', 'autoestima', 'estres'], approaches: ['tcc', 'mindfulness'], populations: ['adultos', 'adolescentes'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 35000, firstSessionDiscount: true, acceptsInsurance: true, years: 11,
    bio: 'Acompaño a personas adultas y adolescentes que viven con ansiedad, estrés o una autoexigencia que ya no les deja descansar. Trabajo con terapia cognitivo-conductual y mindfulness, con objetivos claros desde la primera sesión y herramientas que podés aplicar en tu día a día.',
    quote: 'Pedir ayuda no es debilidad: es el primer paso para sentirte mejor.', degree: 'Maestría en Psicología Clínica', school: 'Universidad de Costa Rica',
  },
  {
    name: 'Andrés Villalobos Mora', title: 'Psicólogo de pareja y familia', gender: 'M', province: 'San José', canton: 'Montes de Oca',
    address: '200 m norte de la Iglesia de San Pedro', lat: 9.9333, lng: -84.05,
    specialties: ['pareja', 'familia', 'sexualidad'], approaches: ['sistemica', 'humanista'], populations: ['parejas', 'familias', 'adultos'],
    languages: ['Español'], presencial: true, virtual: true, price: 40000, firstSessionDiscount: false, acceptsInsurance: false, years: 15,
    bio: 'Llevo más de quince años trabajando con parejas y familias. Creo que los conflictos no son el problema: el problema es cómo los manejamos. En terapia vamos a mejorar la comunicación, sanar heridas y construir acuerdos que funcionen para todos.',
    quote: 'Las relaciones se pueden reparar cuando ambas partes quieren intentarlo.', degree: 'Maestría en Terapia Familiar Sistémica', school: 'Universidad Nacional',
  },
  {
    name: 'Daniela Rojas Campos', title: 'Psicóloga infantil', gender: 'F', province: 'Heredia', canton: 'Heredia',
    address: 'Centro Médico Heredia, piso 2', lat: 9.9981, lng: -84.1165,
    specialties: ['infantil', 'tdah', 'autismo', 'evaluacion'], approaches: ['tcc'], populations: ['ninos', 'familias'],
    languages: ['Español', 'LESCO'], presencial: true, virtual: false, price: 30000, firstSessionDiscount: true, acceptsInsurance: true, years: 8,
    bio: 'Trabajo con niños y niñas de 3 a 12 años y sus familias. Hago evaluaciones de TDAH y del espectro autista, y acompaño a madres, padres y escuelas con estrategias concretas. Las sesiones son lúdicas: el juego es el lenguaje de la infancia.',
    quote: 'Cada niño tiene su ritmo; nuestro trabajo es entenderlo.', degree: 'Licenciatura en Psicología con énfasis en Niñez', school: 'Universidad Latina',
  },
  {
    name: 'Esteban Chaves Araya', title: 'Psicólogo clínico', gender: 'M', province: 'Alajuela', canton: 'Alajuela',
    address: 'Frente al Parque Central de Alajuela', lat: 10.0163, lng: -84.2116,
    specialties: ['adicciones', 'depresion', 'estres'], approaches: ['tcc', 'act'], populations: ['adultos'],
    languages: ['Español'], presencial: true, virtual: true, price: 28000, firstSessionDiscount: false, acceptsInsurance: false, years: 9,
    bio: 'Me especializo en adicciones (alcohol, sustancias, apuestas) y en los procesos de depresión que suelen acompañarlas. Trabajo sin juicios, con un plan de recuperación realista y prevención de recaídas.',
    quote: 'La recuperación no es lineal, pero es posible.', degree: 'Licenciatura en Psicología', school: 'Universidad de Costa Rica',
  },
  {
    name: 'Sofía Herrera Jiménez', title: 'Psicóloga de adolescentes', gender: 'F', province: 'San José', canton: 'Curridabat',
    address: 'Torre Freses, Curridabat', lat: 9.9137, lng: -84.0349,
    specialties: ['adolescentes', 'ansiedad', 'autoestima', 'alimentacion'], approaches: ['dbt', 'tcc'], populations: ['adolescentes', 'adultos'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 33000, firstSessionDiscount: true, acceptsInsurance: true, years: 7,
    bio: 'Acompaño a adolescentes y jóvenes adultos en temas de ansiedad, autoestima, imagen corporal y relación con la comida. Uso herramientas de DBT para regular emociones intensas. Me gusta crear un espacio donde se sientan escuchados de verdad.',
    quote: 'Tus emociones son válidas, aunque a veces se sientan enormes.', degree: 'Maestría en Psicología Clínica y de la Salud', school: 'Universidad Iberoamericana',
  },
  {
    name: 'Luis Fernando Brenes Solano', title: 'Psicoanalista', gender: 'M', province: 'San José', canton: 'Barrio Escalante',
    address: 'Calle 33, Barrio Escalante', lat: 9.9338, lng: -84.0661,
    specialties: ['depresion', 'ansiedad', 'duelo', 'sexualidad'], approaches: ['psicoanalisis'], populations: ['adultos'],
    languages: ['Español', 'Francés'], presencial: true, virtual: true, price: 45000, firstSessionDiscount: false, acceptsInsurance: false, years: 22,
    bio: 'Ofrezco un espacio de escucha para explorar tu historia y los patrones que se repiten en tu vida. El psicoanálisis no da recetas: te ayuda a entender qué te pasa para que puedas elegir distinto.',
    quote: 'Hablar de lo que duele es empezar a transformarlo.', degree: 'Doctorado en Psicoanálisis', school: 'Université Paris Cité',
  },
  {
    name: 'Valeria Méndez Ulate', title: 'Psicóloga especialista en trauma', gender: 'F', province: 'Cartago', canton: 'Cartago',
    address: '100 m sur de la Basílica de los Ángeles', lat: 9.8644, lng: -83.9194,
    specialties: ['trauma', 'ansiedad', 'duelo'], approaches: ['emdr', 'tcc'], populations: ['adultos', 'adolescentes'],
    languages: ['Español'], presencial: true, virtual: true, price: 38000, firstSessionDiscount: false, acceptsInsurance: true, years: 12,
    bio: 'Soy terapeuta EMDR certificada y trabajo con personas que han vivido situaciones traumáticas: violencia, accidentes, abuso o pérdidas repentinas. Vamos a tu ritmo, priorizando siempre tu seguridad emocional.',
    quote: 'Lo que te pasó no define quién podés llegar a ser.', degree: 'Maestría en Psicotraumatología', school: 'Universidad de Costa Rica',
  },
  {
    name: 'Ricardo Alvarado Pérez', title: 'Psicólogo organizacional y clínico', gender: 'M', province: 'Heredia', canton: 'Belén',
    address: 'Centro Corporativo El Cafetal, Belén', lat: 9.98, lng: -84.183,
    specialties: ['estres', 'ansiedad', 'sueno'], approaches: ['act', 'mindfulness'], populations: ['adultos'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 36000, firstSessionDiscount: true, acceptsInsurance: true, years: 10,
    bio: 'Ayudo a profesionales con burnout, estrés laboral, insomnio y decisiones de carrera. Combino ACT y mindfulness para que recuperes energía y claridad sin tener que dejar de lado tus metas.',
    quote: 'Rendir no debería costarte la salud.', degree: 'Maestría en Psicología del Trabajo', school: 'Universidad Nacional',
  },
  {
    name: 'Gabriela Núñez Fallas', title: 'Psicóloga clínica', gender: 'F', province: 'Guanacaste', canton: 'Liberia',
    address: 'Barrio Los Ángeles, Liberia', lat: 10.6346, lng: -85.4377,
    specialties: ['depresion', 'ansiedad', 'pareja', 'autoestima'], approaches: ['humanista', 'tcc'], populations: ['adultos', 'parejas'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 27000, firstSessionDiscount: true, acceptsInsurance: false, years: 6,
    bio: 'Atiendo en Liberia y en línea para todo Guanacaste. Me enfoco en ansiedad, depresión y relaciones de pareja, desde un enfoque humanista y práctico.',
    quote: 'Mereces un espacio donde te escuchen sin juzgarte.', degree: 'Licenciatura en Psicología', school: 'Universidad de Costa Rica, Sede Guanacaste',
  },
  {
    name: 'Jonathan Castro Vargas', title: 'Psicólogo afirmativo LGBTIQ+', gender: 'M', province: 'San José', canton: 'San José Centro',
    address: 'Barrio Amón, Avenida 9', lat: 9.9375, lng: -84.0765,
    specialties: ['lgbtiq', 'ansiedad', 'depresion', 'autoestima'], approaches: ['act', 'humanista'], populations: ['adultos', 'adolescentes'],
    languages: ['Español', 'Inglés', 'Portugués'], presencial: true, virtual: true, price: 30000, firstSessionDiscount: false, acceptsInsurance: false, years: 8,
    bio: 'Ofrezco terapia afirmativa para personas LGBTIQ+ y sus familias: salida del clóset, identidad de género, discriminación y relaciones. Un espacio seguro, respetuoso y sin patologizar.',
    quote: 'Ser quien sos no necesita justificación.', degree: 'Maestría en Estudios de Género y Psicología', school: 'Universidad Nacional',
  },
  {
    name: 'Carolina Zúñiga Leiva', title: 'Neuropsicóloga', gender: 'F', province: 'San José', canton: 'Rohrmoser',
    address: 'Boulevard Rohrmoser, Edificio Médico Sabana', lat: 9.9406, lng: -84.105,
    specialties: ['evaluacion', 'tdah', 'adultomayor'], approaches: ['tcc'], populations: ['ninos', 'adultos', 'adultosmayores'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: false, price: 42000, firstSessionDiscount: false, acceptsInsurance: true, years: 14,
    bio: 'Realizo evaluaciones neuropsicológicas de memoria, atención y funciones ejecutivas para niños, adultos y adultos mayores, con informes claros y recomendaciones para la familia, la escuela y el equipo médico.',
    quote: 'Un buen diagnóstico abre la puerta a la intervención correcta.', degree: 'Maestría en Neuropsicología Clínica', school: 'Universidad de Barcelona',
  },
  {
    name: 'Mauricio Segura Ramírez', title: 'Psicólogo clínico', gender: 'M', province: 'Puntarenas', canton: 'Puntarenas',
    address: 'Paseo de los Turistas, Puntarenas', lat: 9.9763, lng: -84.8384,
    specialties: ['depresion', 'adicciones', 'familia'], approaches: ['sistemica', 'tcc'], populations: ['adultos', 'familias'],
    languages: ['Español'], presencial: true, virtual: true, price: 25000, firstSessionDiscount: true, acceptsInsurance: false, years: 5,
    bio: 'Atiendo a personas y familias de la zona del Pacífico Central. Trabajo depresión, consumo de sustancias y conflictos familiares con un enfoque cercano y accesible.',
    quote: 'Nadie debería atravesar las dificultades en soledad.', degree: 'Licenciatura en Psicología', school: 'Universidad Técnica Nacional',
  },
  {
    name: 'Natalia Arias Monge', title: 'Psicóloga perinatal', gender: 'F', province: 'Alajuela', canton: 'Grecia',
    address: 'Grecia centro, 50 m este de la iglesia metálica', lat: 10.0731, lng: -84.3119,
    specialties: ['ansiedad', 'depresion', 'familia', 'duelo'], approaches: ['humanista', 'mindfulness'], populations: ['adultos', 'parejas'],
    languages: ['Español'], presencial: true, virtual: true, price: 29000, firstSessionDiscount: true, acceptsInsurance: false, years: 9,
    bio: 'Acompaño embarazo, posparto, infertilidad y duelo gestacional. También trabajo con parejas que están viviendo la transición a la maternidad y paternidad.',
    quote: 'Cuidar a quien cuida también es urgente.', degree: 'Especialidad en Psicología Perinatal', school: 'Universidad Católica de Costa Rica',
  },
  {
    name: 'Fernando Quirós Bolaños', title: 'Psicólogo de adolescentes y jóvenes', gender: 'M', province: 'Cartago', canton: 'Tres Ríos',
    address: 'Terramall, Tres Ríos', lat: 9.907, lng: -83.986,
    specialties: ['adolescentes', 'tdah', 'adicciones'], approaches: ['tcc', 'dbt'], populations: ['adolescentes', 'familias'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 31000, firstSessionDiscount: false, acceptsInsurance: true, years: 7,
    bio: 'Trabajo con adolescentes y jóvenes en TDAH, uso problemático de tecnología y videojuegos, consumo de sustancias y motivación académica. Incluyo a la familia cuando es necesario.',
    quote: 'Detrás de cada conducta hay una necesidad.', degree: 'Licenciatura en Psicología', school: 'Universidad de Costa Rica',
  },
  {
    name: 'Isabel Cordero Salas', title: 'Psicogerontóloga', gender: 'F', province: 'San José', canton: 'Moravia',
    address: 'San Vicente de Moravia, frente al parque', lat: 9.9614, lng: -84.0486,
    specialties: ['adultomayor', 'duelo', 'depresion'], approaches: ['humanista'], populations: ['adultosmayores', 'familias'],
    languages: ['Español'], presencial: true, virtual: true, price: 26000, firstSessionDiscount: false, acceptsInsurance: true, years: 18,
    bio: 'Me dedico al bienestar de las personas adultas mayores y de quienes las cuidan: soledad, duelo, deterioro cognitivo y sobrecarga del cuidador. Realizo visitas domiciliarias en el GAM.',
    quote: 'Envejecer con dignidad es un derecho.', degree: 'Maestría en Gerontología', school: 'Universidad de Costa Rica',
  },
  {
    name: 'Pablo Ureña Calderón', title: 'Psicólogo clínico', gender: 'M', province: 'San José', canton: 'Pérez Zeledón',
    address: 'San Isidro de El General, contiguo al Banco Nacional', lat: 9.372, lng: -83.7036,
    specialties: ['ansiedad', 'depresion', 'pareja'], approaches: ['tcc', 'act'], populations: ['adultos', 'parejas', 'adolescentes'],
    languages: ['Español'], presencial: true, virtual: true, price: 24000, firstSessionDiscount: true, acceptsInsurance: false, years: 4,
    bio: 'Atiendo en la Zona Sur y en línea. Trabajo ansiedad, depresión y conflictos de pareja con técnicas basadas en evidencia y un estilo cercano.',
    quote: 'Pequeños cambios sostenidos generan grandes resultados.', degree: 'Licenciatura en Psicología', school: 'Universidad Nacional, Sede Brunca',
  },
  {
    name: 'Laura Montero Esquivel', title: 'Psicóloga especialista en TOC y ansiedad', gender: 'F', province: 'San José', canton: 'Santa Ana',
    address: 'Forum 1, Santa Ana', lat: 9.9326, lng: -84.1826,
    specialties: ['toc', 'ansiedad', 'sueno'], approaches: ['tcc', 'act'], populations: ['adultos', 'adolescentes'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 39000, firstSessionDiscount: false, acceptsInsurance: true, years: 13,
    bio: 'Me especializo en TOC, fobias y ataques de pánico con exposición y prevención de respuesta (EPR), el tratamiento con mayor evidencia. Trabajo de forma estructurada y colaborativa.',
    quote: 'La ansiedad se aprende a manejar, no a evitar.', degree: 'Maestría en Terapia Cognitivo-Conductual', school: 'Universidad Complutense de Madrid',
  },
  {
    name: 'Diego Sánchez Rodríguez', title: 'Psicólogo clínico', gender: 'M', province: 'Limón', canton: 'Limón',
    address: 'Avenida 2, Limón centro', lat: 9.9907, lng: -83.036,
    specialties: ['depresion', 'trauma', 'familia', 'adolescentes'], approaches: ['sistemica', 'humanista'], populations: ['adultos', 'adolescentes', 'familias'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 25000, firstSessionDiscount: true, acceptsInsurance: false, years: 6,
    bio: 'Atiendo en Limón y en línea, en español e inglés. Trabajo con familias, adolescentes y adultos en depresión y experiencias traumáticas, respetando la diversidad cultural de la provincia.',
    quote: 'Sanar también es un acto comunitario.', degree: 'Licenciatura en Psicología', school: 'Universidad de Costa Rica, Sede del Caribe',
  },
  {
    name: 'Paola Jiménez Barquero', title: 'Psicóloga clínica y sexóloga', gender: 'F', province: 'Heredia', canton: 'Barva',
    address: 'Barva centro, costado sur de la plaza', lat: 10.0217, lng: -84.1228,
    specialties: ['sexualidad', 'pareja', 'autoestima', 'lgbtiq'], approaches: ['tcc', 'sistemica'], populations: ['adultos', 'parejas'],
    languages: ['Español'], presencial: true, virtual: true, price: 34000, firstSessionDiscount: true, acceptsInsurance: false, years: 10,
    bio: 'Psicóloga y sexóloga clínica. Acompaño dificultades sexuales, deseo, dolor, eyaculación precoz y salud sexual en pareja, en un espacio sin tabúes.',
    quote: 'La sexualidad también es salud.', degree: 'Maestría en Sexología Clínica', school: 'Universidad Autónoma de Centroamérica',
  },
  {
    name: 'Kevin Mora Hidalgo', title: 'Psicólogo en línea', gender: 'M', province: 'Guanacaste', canton: 'Santa Cruz (Tamarindo)',
    address: 'Atención 100% en línea · Tamarindo', lat: 10.2993, lng: -85.8371,
    specialties: ['ansiedad', 'estres', 'lgbtiq', 'adicciones'], approaches: ['act', 'mindfulness'], populations: ['adultos'],
    languages: ['Español', 'Inglés'], presencial: false, virtual: true, price: 30000, firstSessionDiscount: true, acceptsInsurance: false, years: 5,
    bio: 'Atiendo exclusivamente en línea a personas en todo el país y a costarricenses en el exterior. Ideal si tenés horarios complicados o vivís lejos de la GAM.',
    quote: 'La terapia también puede adaptarse a tu vida.', degree: 'Licenciatura en Psicología', school: 'Universidad Latina',
  },
  {
    name: 'Ana Lucía Vega Porras', title: 'Psicóloga de trastornos alimentarios', gender: 'F', province: 'San José', canton: 'Tibás',
    address: 'San Juan de Tibás, Plaza Rofas', lat: 9.9578, lng: -84.0811,
    specialties: ['alimentacion', 'autoestima', 'ansiedad'], approaches: ['dbt', 'tcc'], populations: ['adolescentes', 'adultos'],
    languages: ['Español'], presencial: true, virtual: true, price: 32000, firstSessionDiscount: false, acceptsInsurance: true, years: 9,
    bio: 'Acompaño procesos de anorexia, bulimia y trastorno por atracón, coordinando con nutrición y psiquiatría cuando hace falta. Mi meta es que recuperes una relación tranquila con la comida y con tu cuerpo.',
    quote: 'Tu valor no se mide en una báscula.', degree: 'Maestría en Psicología Clínica', school: 'Universidad Iberoamericana',
  },
  {
    name: 'Roberto Garro Elizondo', title: 'Psicólogo clínico', gender: 'M', province: 'Alajuela', canton: 'San Carlos',
    address: 'Ciudad Quesada, 75 m oeste del mercado', lat: 10.3238, lng: -84.4271,
    specialties: ['depresion', 'pareja', 'duelo', 'familia'], approaches: ['humanista', 'sistemica'], populations: ['adultos', 'parejas', 'familias'],
    languages: ['Español'], presencial: true, virtual: true, price: 23000, firstSessionDiscount: true, acceptsInsurance: false, years: 16,
    bio: 'Atiendo en la Zona Norte desde hace más de quince años. Trabajo duelo, conflictos de pareja y familia, y procesos de depresión con un enfoque humano y cercano.',
    quote: 'Escuchar con calma es la base de todo cambio.', degree: 'Maestría en Psicología Clínica', school: 'Universidad Nacional',
  },
  {
    name: 'Melissa Cascante Vindas', title: 'Psicóloga infantil y familiar', gender: 'F', province: 'Cartago', canton: 'Turrialba',
    address: 'Turrialba centro, frente al Colegio Clodomiro Picado', lat: 9.9046, lng: -83.6833,
    specialties: ['infantil', 'familia', 'autismo'], approaches: ['sistemica', 'tcc'], populations: ['ninos', 'familias'],
    languages: ['Español', 'LESCO'], presencial: true, virtual: false, price: 24000, firstSessionDiscount: false, acceptsInsurance: false, years: 7,
    bio: 'Trabajo con niños, niñas y sus familias en temas de conducta, emociones, autismo y crianza respetuosa. Doy talleres para padres y madres en Turrialba.',
    quote: 'Criar también se aprende, y no hay que hacerlo solos.', degree: 'Licenciatura en Psicología', school: 'Universidad de Costa Rica, Sede del Atlántico',
  },
  {
    name: 'Tomás Rivera Lobo', title: 'Psicólogo clínico', gender: 'M', province: 'Puntarenas', canton: 'Garabito (Jacó)',
    address: 'Jacó, Avenida Pastor Díaz', lat: 9.6143, lng: -84.6283,
    specialties: ['ansiedad', 'adicciones', 'trauma'], approaches: ['emdr', 'act'], populations: ['adultos'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 33000, firstSessionDiscount: false, acceptsInsurance: false, years: 8,
    bio: 'Atiendo en español e inglés en el Pacífico Central. Trabajo ansiedad, trauma y adicciones con EMDR y ACT.',
    quote: 'Recuperar la calma es posible.', degree: 'Maestría en Psicología Clínica', school: 'Universidad Latina',
  },
  {
    name: 'Stephanie Aguilar Rojas', title: 'Psicóloga clínica', gender: 'F', province: 'Limón', canton: 'Pococí (Guápiles)',
    address: 'Guápiles centro, Plaza Guápiles', lat: 10.2166, lng: -83.784,
    specialties: ['ansiedad', 'depresion', 'adolescentes', 'autoestima'], approaches: ['tcc', 'humanista'], populations: ['adolescentes', 'adultos'],
    languages: ['Español'], presencial: true, virtual: true, price: 22000, firstSessionDiscount: true, acceptsInsurance: false, years: 3,
    bio: 'Psicóloga joven y cercana. Trabajo ansiedad, depresión y autoestima con adolescentes y adultos de la zona de Pococí y en línea.',
    quote: 'Paso a paso también se llega lejos.', degree: 'Licenciatura en Psicología', school: 'Universidad Florencio del Castillo',
  },
  {
    name: 'Alejandro Fonseca Blanco', title: 'Psicólogo clínico', gender: 'M', province: 'Guanacaste', canton: 'Nicoya',
    address: 'Nicoya centro, 100 m norte del parque', lat: 10.1483, lng: -85.452,
    specialties: ['adultomayor', 'duelo', 'depresion', 'sueno'], approaches: ['humanista', 'mindfulness'], populations: ['adultos', 'adultosmayores'],
    languages: ['Español'], presencial: true, virtual: true, price: 23000, firstSessionDiscount: false, acceptsInsurance: false, years: 12,
    bio: 'Trabajo en la península de Nicoya con adultos y adultos mayores: duelo, depresión, insomnio y cambios de etapa de vida.',
    quote: 'Cada etapa de la vida merece cuidado.', degree: 'Licenciatura en Psicología', school: 'Universidad Nacional, Sede Chorotega',
  },
  {
    name: 'Fiorella Badilla Marín', title: 'Psicóloga especialista en DBT', gender: 'F', province: 'San José', canton: 'Sabana',
    address: 'Sabana Norte, Edificio Torre La Sabana', lat: 9.9405, lng: -84.0935,
    specialties: ['depresion', 'trauma', 'adolescentes', 'alimentacion'], approaches: ['dbt', 'mindfulness'], populations: ['adolescentes', 'adultos'],
    languages: ['Español', 'Inglés'], presencial: true, virtual: true, price: 44000, firstSessionDiscount: false, acceptsInsurance: true, years: 11,
    bio: 'Dirijo un programa de DBT con terapia individual y grupos de habilidades para personas con emociones muy intensas, autolesiones o crisis frecuentes.',
    quote: 'Se puede construir una vida que valga la pena vivirse.', degree: 'Maestría en Psicología Clínica', school: 'University of Washington',
  },
  {
    name: 'Óscar Madrigal Soto', title: 'Psicólogo de pareja', gender: 'M', province: 'Heredia', canton: 'Santo Domingo',
    address: 'Santo Domingo de Heredia, frente al Colegio', lat: 9.9805, lng: -84.0889,
    specialties: ['pareja', 'sexualidad', 'estres'], approaches: ['sistemica', 'tcc'], populations: ['parejas', 'adultos'],
    languages: ['Español'], presencial: true, virtual: true, price: 37000, firstSessionDiscount: true, acceptsInsurance: false, years: 13,
    bio: 'Acompaño a parejas en crisis, infidelidad, decisiones de separación y planificación de convivencia o matrimonio, con herramientas prácticas para comunicarse mejor.',
    quote: 'Una buena relación se construye todos los días.', degree: 'Maestría en Terapia de Pareja', school: 'Universidad Católica de Costa Rica',
  },
]

// ---------- generación determinística de datos derivados ----------

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function seeded(seed: string) {
  let x = hash(seed) || 1
  return () => {
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    return ((x >>> 0) % 10000) / 10000
  }
}

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const COLORS = ['#0284c7', '#7c3aed', '#db2777', '#ea580c', '#2563eb', '#0891b2', '#65a30d', '#c026d3', '#b45309', '#4f46e5']

// retratos de referencia de randomuser.me (fotos libres para maquetas), uno distinto por perfil
const WOMEN = [44, 65, 68, 79, 90, 12, 26, 57, 33, 47, 21, 72, 8, 85, 17, 50]
const MEN = [32, 46, 52, 75, 22, 11, 67, 36, 85, 15, 61, 41, 29, 54, 18, 70]
const genderIndex = (i: number) => BASES.slice(0, i).filter((b) => b.gender === BASES[i].gender).length
const photoFor = (i: number) => {
  const n = genderIndex(i)
  return BASES[i].gender === 'F'
    ? `https://randomuser.me/api/portraits/women/${WOMEN[n % WOMEN.length]}.jpg`
    : `https://randomuser.me/api/portraits/men/${MEN[n % MEN.length]}.jpg`
}

const AUTHORS = ['María J.', 'Carlos R.', 'Ana P.', 'José M.', 'Laura V.', 'Diego S.', 'Fernanda C.', 'Luis A.', 'Karla M.', 'Andrés Q.', 'Sofía L.', 'Pablo G.', 'Valeria R.', 'Daniel B.', 'Gabriela T.', 'Anónimo']

const REVIEW_TEXTS = [
  'Me sentí escuchada desde la primera sesión. Muy profesional y empática.',
  'Excelente profesional. Me dio herramientas muy concretas para manejar la ansiedad.',
  'Muy puntual y respetuoso. Las sesiones en línea funcionan perfecto.',
  'Llegamos como pareja en un momento muy difícil y hoy nos comunicamos mucho mejor.',
  'Mi hijo la adora y hemos visto cambios enormes en casa y en la escuela.',
  'Un espacio seguro. Por fin entendí cosas que llevaba años cargando.',
  'Recomendado al 100%. Explica todo con mucha claridad.',
  'La primera vez que voy a terapia y fue mucho más fácil de lo que pensaba.',
  'Muy humano y cercano. Me ayudó a atravesar el duelo por mi papá.',
  'El consultorio es muy cómodo y fácil de llegar. Gran experiencia.',
  'Me ayudó a salir del burnout y a poner límites en el trabajo.',
  'Muy buena, aunque a veces cuesta conseguir espacio en la agenda.',
]
const REVIEW_TAGS = ['Empática', 'Puntual', 'Clara', 'Me ayudó mucho', 'Buen ambiente', 'Profesional', 'Flexible']

export const PSYCHOLOGISTS: Psychologist[] = BASES.map((b, i) => {
  const rnd = seeded(b.name)
  const id = slugify(b.name)
  const nReviews = 3 + Math.floor(rnd() * 4)
  const reviews: Review[] = Array.from({ length: nReviews }, (_, k) => {
    const daysAgo = Math.floor(rnd() * 300) + 3
    const d = new Date(2026, 11, 16)
    d.setDate(d.getDate() - daysAgo)
    return {
      id: `${id}-r${k}`,
      author: AUTHORS[Math.floor(rnd() * AUTHORS.length)],
      date: d.toISOString(),
      rating: rnd() > 0.85 ? 4 : 5,
      text: REVIEW_TEXTS[Math.floor(rnd() * REVIEW_TEXTS.length)],
      tags: [REVIEW_TAGS[Math.floor(rnd() * REVIEW_TAGS.length)], REVIEW_TAGS[Math.floor(rnd() * REVIEW_TAGS.length)]].filter((t, j, a) => a.indexOf(t) === j),
    }
  }).sort((a, z) => z.date.localeCompare(a.date))
  const { degree, school, ...rest } = b
  const srnd = seeded(`${b.name}-stats`)
  const patients = Math.round(b.years * (14 + srnd() * 12))
  const stats = {
    patients,
    completed: Math.round(patients * (0.55 + srnd() * 0.2)),
    sessions: Math.round(patients * (9 + srnd() * 6)),
  }
  return {
    ...rest,
    id,
    reviews,
    rating: Math.round((4.5 + rnd() * 0.5) * 10) / 10,
    reviewCount: 8 + Math.floor(rnd() * 140),
    color: COLORS[i % COLORS.length],
    photo: photoFor(i),
    stats,
    license: `PSI-${(3000 + Math.floor(rnd() * 9000)).toString()}`,
    verified: i % 7 !== 5,
    responseHours: [1, 2, 4, 6, 12, 24][Math.floor(rnd() * 6)],
    sessionMinutes: b.specialties.includes('pareja') || b.specialties.includes('evaluacion') ? 60 : 50,
    education: [
      { degree, school, year: 2026 - b.years + (degree.startsWith('Licenciatura') ? 0 : 2) },
      { degree: 'Bachillerato en Psicología', school: school.split(',')[0], year: 2026 - b.years - 2 },
    ],
  }
})

// ---------- disponibilidad simulada ----------

const ALL_SLOTS = ['07:00', '08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']

export function slotsFor(p: Psychologist, date: Date): string[] {
  const day = date.getDay()
  if (day === 0) return []
  const rnd = seeded(`${p.id}-${date.toDateString()}`)
  const pool = day === 6 ? ALL_SLOTS.slice(1, 5) : ALL_SLOTS
  return pool.filter(() => rnd() > 0.55)
}

/** Espacios que todavía se pueden reservar (excluye horas ya pasadas de hoy, con 1 h de margen). */
export function bookableSlots(p: Psychologist, date: Date): string[] {
  const now = new Date()
  const slots = slotsFor(p, date)
  if (date.toDateString() !== now.toDateString()) return slots
  return slots.filter((s) => Number(s.slice(0, 2)) > now.getHours())
}

export function nextAvailable(p: Psychologist, from = new Date()): { date: Date; slot: string } | null {
  for (let i = 0; i < 21; i++) {
    const d = new Date(from)
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() + i)
    const s = bookableSlots(p, d)
    if (s.length) return { date: d, slot: s[0] }
  }
  return null
}

export function initials(name: string) {
  const parts = name.split(' ')
  return (parts[0][0] + (parts[parts.length - 2]?.[0] ?? parts[1][0])).toUpperCase()
}
