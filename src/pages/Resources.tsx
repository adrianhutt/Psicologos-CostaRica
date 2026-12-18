import { BookOpen, ChevronDown, LifeBuoy, Phone, Wind } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Section } from '../components/ui'
import { APPROACHES, CRISIS_LINES } from '../data/taxonomy'

const ARTICLES = [
  { t: 'Cómo saber si necesito ir al psicólogo', c: 'Primeros pasos', min: 5, body: 'Si una emoción o situación te está afectando el sueño, el trabajo, los estudios o tus relaciones por más de dos semanas, vale la pena consultar. No hace falta "estar muy mal": la terapia también sirve para prevenir y crecer.', specialty: '' },
  { t: '5 señales de ansiedad que solemos ignorar', c: 'Ansiedad', min: 4, body: 'Tensión muscular, irritabilidad, dificultad para concentrarte, problemas para dormir y una sensación constante de alerta. La ansiedad no siempre se ve como un ataque de pánico.', specialty: 'ansiedad' },
  { t: 'Terapia de pareja: ¿cuándo es el momento?', c: 'Pareja', min: 6, body: 'Lo ideal es antes de que el conflicto se vuelva crónico. Si discuten siempre por lo mismo, sienten distancia o hubo una ruptura de confianza, un espacio neutral puede ayudar.', specialty: 'pareja' },
  { t: 'Mi hijo podría tener TDAH, ¿qué hago?', c: 'Niñez', min: 7, body: 'Observá en qué contextos aparecen las dificultades, conversá con la escuela y buscá una evaluación con un profesional especializado. Un diagnóstico temprano permite apoyos oportunos.', specialty: 'tdah' },
  { t: 'Burnout: más que cansancio', c: 'Trabajo', min: 5, body: 'El burnout combina agotamiento, cinismo hacia el trabajo y sensación de ineficacia. Descansar el fin de semana no lo resuelve: requiere cambios en límites, carga y significado.', specialty: 'estres' },
  { t: 'Acompañar un duelo sin decir lo incorrecto', c: 'Duelo', min: 4, body: 'Más que frases, la persona necesita presencia. Escuchar, nombrar a quien falleció y ofrecer ayuda concreta suele valer más que cualquier consejo.', specialty: 'duelo' },
]

const phases = [['Inhalá', 4], ['Sostené', 4], ['Exhalá', 6]] as const

function Breathing() {
  const [on, setOn] = useState(false)
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => setPhase((phase + 1) % 3), phases[phase][1] * 1000)
    return () => clearTimeout(t)
  }, [on, phase])
  const scale = !on ? 1 : phase === 0 ? 1.5 : phase === 1 ? 1.5 : 1
  return (
    <div className="rounded-3xl bg-gradient-to-br from-sky-50 to-brand-50 border border-slate-200 p-8 text-center">
      <h3 className="text-xl font-bold flex items-center justify-center gap-2"><Wind className="text-brand-600" /> Ejercicio de respiración</h3>
      <p className="text-slate-600 text-sm mt-1">Un minuto para bajar la activación: 4 segundos inhalar, 4 sostener, 6 exhalar.</p>
      <div className="h-56 grid grid-cols-1 place-items-center">
        <div
          className="w-28 h-28 rounded-full bg-brand-500/80 grid grid-cols-1 place-items-center text-white font-semibold shadow-xl shadow-brand-500/30"
          style={{ transform: `scale(${scale})`, transition: `transform ${on ? phases[phase][1] : 0.3}s ease-in-out` }}
        >
          {on ? phases[phase][0] : 'Listo'}
        </div>
      </div>
      <button onClick={() => { setOn(!on); setPhase(0) }} className="rounded-xl bg-brand-700 text-white px-6 py-2.5 font-semibold">{on ? 'Detener' : 'Comenzar'}</button>
    </div>
  )
}

export default function Resources() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <section id="crisis" className="scroll-mt-40 bg-rose-50 border-b-2 border-rose-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
          <h1 className="text-4xl sm:text-5xl font-bold text-rose-950 flex items-center gap-3"><LifeBuoy size={44} className="text-rose-600 shrink-0" /> Ayuda inmediata</h1>
          <p className="mt-4 text-lg sm:text-xl text-rose-900 max-w-3xl">Si estás pensando en hacerte daño o sentís que no podés más, no estás solo/a. Llamá ahora: hay personas preparadas para escucharte.</p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {CRISIS_LINES.map((c) => (
              <a
                key={c.number}
                href={`tel:${c.tel}`}
                className={`group rounded-3xl p-6 sm:p-7 flex flex-col gap-3 shadow-sm hover:shadow-xl transition ${c.urgent ? 'bg-rose-600 text-white' : 'bg-white text-slate-900 border-2 border-rose-200 hover:border-rose-400'}`}
              >
                <div className={`text-base font-semibold ${c.urgent ? 'text-rose-50' : 'text-rose-700'}`}>{c.name}</div>
                <div className={`font-extrabold tracking-tight tabular-nums leading-none whitespace-nowrap ${c.number.length > 5 ? 'text-4xl lg:text-5xl' : 'text-5xl sm:text-6xl'}`}>{c.number}</div>
                <p className={`text-base ${c.urgent ? 'text-rose-50' : 'text-slate-600'}`}>{c.desc}</p>
                <p className={`text-sm font-medium ${c.urgent ? 'text-rose-100' : 'text-slate-500'}`}>{c.hours}</p>
                <span className={`mt-auto inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 text-lg font-bold ${c.urgent ? 'bg-white text-rose-700' : 'bg-rose-600 text-white group-hover:bg-rose-700'}`}>
                  <Phone size={20} /> Llamar al {c.number}
                </span>
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-white/70 border border-rose-200 p-5 max-w-3xl text-rose-950">
            <h2 className="font-bold text-lg">Si estás con alguien en riesgo</h2>
            <ul className="mt-2 space-y-1 text-base list-disc pl-5">
              <li>No lo dejés solo/a y hablale con calma, sin juzgar.</li>
              <li>Alejá objetos con los que pueda hacerse daño, si es seguro hacerlo.</li>
              <li>Si hay peligro inmediato, llamá al 911.</li>
            </ul>
          </div>
          <p className="mt-4 text-xs text-rose-800/70">Números revisados en diciembre de 2026. Verificalos de nuevo antes de publicar la plataforma.</p>
        </div>
      </section>

      <Section title="Guías y artículos" subtitle="Información clara, escrita por profesionales, para entender lo que te pasa.">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.map((a, i) => (
            <article key={a.t} className="rounded-3xl bg-white border border-slate-200 p-6 flex flex-col">
              <div className="text-xs font-semibold text-brand-700 uppercase tracking-wide">{a.c} · {a.min} min</div>
              <h3 className="mt-2 text-lg font-semibold">{a.t}</h3>
              <p className={`mt-2 text-slate-600 text-sm ${open === i ? '' : 'line-clamp-2'}`}>{a.body}</p>
              <div className="mt-auto pt-4 flex gap-3 text-sm font-semibold">
                <button onClick={() => setOpen(open === i ? null : i)} className="text-slate-700 inline-flex items-center gap-1"><BookOpen size={15} /> {open === i ? 'Cerrar' : 'Leer'}</button>
                {a.specialty && <Link to={`/buscar?especialidad=${a.specialty}`} className="text-brand-700">Ver especialistas →</Link>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6"><Breathing /></section>

      <Section title="Glosario de enfoques terapéuticos" subtitle="¿TCC, psicoanálisis, EMDR? Te explicamos qué es cada uno para que elijas con información.">
        <div className="max-w-3xl divide-y divide-slate-200 rounded-2xl bg-white border border-slate-200">
          {APPROACHES.map((a, i) => (
            <details key={a.id} open={i === 0} className="group p-5">
              <summary className="flex justify-between items-center cursor-pointer font-medium list-none">
                {a.label} <ChevronDown size={18} className="group-open:rotate-180 transition" />
              </summary>
              <p className="mt-2 text-slate-600">{a.desc}</p>
              <Link to={`/buscar?enfoque=${a.id}`} className="mt-2 inline-block text-sm font-semibold text-brand-700">Psicólogos con este enfoque →</Link>
            </details>
          ))}
        </div>
      </Section>
    </>
  )
}
