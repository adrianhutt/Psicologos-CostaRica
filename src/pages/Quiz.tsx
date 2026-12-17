import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import BookingModal from '../components/BookingModal'
import PsychologistCard from '../components/PsychologistCard'
import type { Psychologist } from '../data/psychologists'
import { PROVINCES, SPECIALTIES, type PopulationId, type SpecialtyId } from '../data/taxonomy'
import { getAll } from '../lib/api'

type Answers = {
  who?: PopulationId
  topics: SpecialtyId[]
  modality?: 'presencial' | 'virtual' | 'any'
  province?: string
  budget?: number
  gender?: 'F' | 'M' | 'any'
}

const WHO: { v: PopulationId; l: string; e: string }[] = [
  { v: 'adultos', l: 'Para mí', e: '🙋' },
  { v: 'ninos', l: 'Para mi hijo/a (niño)', e: '🧒' },
  { v: 'adolescentes', l: 'Para un/a adolescente', e: '🧑‍🎓' },
  { v: 'parejas', l: 'Para mi pareja y yo', e: '💑' },
  { v: 'familias', l: 'Para mi familia', e: '👨‍👩‍👧' },
  { v: 'adultosmayores', l: 'Para un adulto mayor', e: '👵' },
]

function score(p: Psychologist, a: Answers) {
  // temas (40): coincidencia ponderada; pesa más si es una de sus especialidades principales
  const topic = a.topics.length
    ? a.topics.reduce((acc, t) => {
        const i = p.specialties.indexOf(t)
        return acc + (i === -1 ? 0 : i < 2 ? 1 : 0.7)
      }, 0) / a.topics.length
    : 1
  let s = 40 * topic
  // población (20)
  if (a.who && p.populations.includes(a.who)) s += 20
  // modalidad y ubicación (15)
  const modalOk = a.modality === 'any' || (a.modality === 'presencial' && p.presencial) || (a.modality === 'virtual' && p.virtual)
  if (modalOk) s += a.modality === 'virtual' || !a.province || p.province === a.province ? 15 : 5
  // presupuesto (12)
  if (!a.budget || p.price <= a.budget) s += 12
  else if (p.price <= a.budget * 1.15) s += 5
  // género (5)
  if (!a.gender || a.gender === 'any' || a.gender === p.gender) s += 5
  // calidad (8): calificación, verificación
  s += Math.max(0, (p.rating - 4.4) / 0.6) * 5 + (p.verified ? 3 : 0)
  return Math.min(99, Math.round(s))
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [a, setA] = useState<Answers>({ topics: [] })
  const [booking, setBooking] = useState<Psychologist | null>(null)

  const steps = [
    {
      q: '¿Para quién es la terapia?',
      body: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WHO.map((w) => (
            <Option key={w.v} active={a.who === w.v} onClick={() => { setA({ ...a, who: w.v }); setStep(1) }}>
              <span className="text-2xl">{w.e}</span> {w.l}
            </Option>
          ))}
        </div>
      ),
    },
    {
      q: '¿Qué te gustaría trabajar?',
      hint: 'Elegí hasta 3 temas.',
      body: (
        <>
          <div className="flex flex-wrap gap-2">
            {SPECIALTIES.map((s) => {
              const on = a.topics.includes(s.id)
              return (
                <button
                  key={s.id}
                  onClick={() => setA({ ...a, topics: on ? a.topics.filter((t) => t !== s.id) : a.topics.length < 3 ? [...a.topics, s.id] : a.topics })}
                  className={`rounded-full border px-4 py-2 text-sm font-medium ${on ? 'bg-brand-700 border-brand-700 text-white' : 'bg-white border-slate-200 hover:border-brand-500'}`}
                >
                  {s.emoji} {s.label}
                </button>
              )
            })}
          </div>
          <button disabled={!a.topics.length} onClick={() => setStep(2)} className="mt-6 rounded-xl bg-brand-700 text-white px-6 py-3 font-semibold disabled:opacity-40">Continuar</button>
        </>
      ),
    },
    {
      q: '¿Cómo preferís las sesiones?',
      body: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {([['presencial', '🏢 Presencial'], ['virtual', '💻 En línea'], ['any', '🤷 Me da igual']] as const).map(([v, l]) => (
            <Option key={v} active={a.modality === v} onClick={() => { setA({ ...a, modality: v }); setStep(v === 'virtual' ? 4 : 3) }}>{l}</Option>
          ))}
        </div>
      ),
    },
    {
      q: '¿En qué provincia estás?',
      body: (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PROVINCES.map((p) => (
            <Option key={p} active={a.province === p} onClick={() => { setA({ ...a, province: p }); setStep(4) }}>{p}</Option>
          ))}
        </div>
      ),
    },
    {
      q: '¿Cuál es tu presupuesto por sesión?',
      body: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {([[25000, 'Hasta ₡25.000'], [32000, 'Hasta ₡32.000'], [40000, 'Hasta ₡40.000'], [0, 'No es un factor']] as const).map(([v, l]) => (
            <Option key={l} active={a.budget === v} onClick={() => { setA({ ...a, budget: v }); setStep(5) }}>{l}</Option>
          ))}
        </div>
      ),
    },
    {
      q: '¿Tenés preferencia sobre el género del profesional?',
      body: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {([['F', 'Prefiero mujer'], ['M', 'Prefiero hombre'], ['any', 'Me es indiferente']] as const).map(([v, l]) => (
            <Option key={v} active={a.gender === v} onClick={() => { setA({ ...a, gender: v }); setStep(6) }}>{l}</Option>
          ))}
        </div>
      ),
    },
  ]

  const results = useMemo(
    () => (step === 6 ? getAll().map((p) => ({ p, s: score(p, a) })).sort((x, y) => y.s - x.s).slice(0, 6) : []),
    [step, a],
  )

  const back = () => setStep(step === 4 && a.modality === 'virtual' ? 2 : step - 1)

  if (step === 6)
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="text-center">
          <Sparkles className="mx-auto text-amber-500" size={36} />
          <h1 className="mt-2 text-3xl font-bold">Tus mejores coincidencias</h1>
          <p className="mt-2 text-slate-600">Según tus respuestas, estos profesionales encajan mejor con lo que buscás.</p>
          <button onClick={() => { setStep(0); setA({ topics: [] }) }} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700"><RotateCcw size={14} /> Repetir el test</button>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {results.map(({ p, s }) => (
            <div key={p.id} className="relative">
              <span className={`absolute -top-3 left-5 z-10 rounded-full px-3 py-1 text-xs font-bold shadow ${s >= 85 ? 'bg-brand-700 text-white' : 'bg-white text-slate-700 border border-slate-200'}`}>
                {s}% de coincidencia
              </span>
              <PsychologistCard p={p} onBook={setBooking} />
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">
          ¿Querés explorar más? <Link to={`/buscar?${a.topics[0] ? `especialidad=${a.topics[0]}` : ''}`} className="font-semibold text-brand-700">Ver todos los resultados</Link>
        </p>
        {booking && <BookingModal key={booking.id} p={booking} open onClose={() => setBooking(null)} />}
      </div>
    )

  const cur = steps[step]
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <div className="flex items-center gap-3 text-sm text-slate-500">
        {step > 0 && <button onClick={back} className="p-1 rounded-lg hover:bg-slate-200" aria-label="Atrás"><ArrowLeft size={18} /></button>}
        Pregunta {step + 1} de {steps.length}
      </div>
      <div className="mt-3 h-2 rounded-full bg-slate-200 overflow-hidden">
        <div className="h-full bg-brand-600 transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
      </div>
      <h1 className="mt-8 text-3xl font-bold text-slate-900">{cur.q}</h1>
      {'hint' in cur && <p className="mt-1 text-slate-500">{cur.hint}</p>}
      <div className="mt-6">{cur.body}</div>
      <p className="mt-12 text-xs text-slate-400">Este test es orientativo y no constituye un diagnóstico. Tus respuestas no se guardan.</p>
    </div>
  )
}

function Option({ children, active, onClick }: { children: React.ReactNode; active?: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left font-medium transition ${active ? 'border-brand-600 bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-500'}`}>
      {children}
    </button>
  )
}
