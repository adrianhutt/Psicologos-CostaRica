import { Bell, CalendarDays, CheckCircle2, Circle, Eye, HeartHandshake, MessageSquare, Monitor, PlayCircle, Star, TrendingUp, Users, Wallet } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Stars, VideoPlayer } from '../components/ui'
import { eventsBy, kindLabel } from '../data/events'
import { seeded, slotsFor, type Psychologist } from '../data/psychologists'
import { getAll, getById } from '../lib/api'
import { crc, fmtDate } from '../lib/format'
import { setVideo, useStore } from '../lib/store'
import { parseVideo } from '../lib/video'

const HOURS = ['07:00', '08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']
const PATIENTS = ['Andrea M.', 'Bryan S.', 'Camila R.', 'David L.', 'Elena V.', 'Felipe C.', 'Gloria A.', 'Hugo P.', 'Irene Q.', 'Jorge B.', 'Karen F.', 'Leonardo D.', 'Mónica G.', 'Nicolás H.']
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

type Booked = { day: Date; slot: string; patient: string; modality: 'presencial' | 'virtual'; mine?: boolean; first?: boolean }

function weekDays() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  const monday = new Date(d)
  monday.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return Array.from({ length: 6 }, (_, i) => { const x = new Date(monday); x.setDate(monday.getDate() + i); return x })
}

function useAgenda(p: Psychologist) {
  const appts = useStore((s) => s.appointments)
  return useMemo(() => {
    const mine = appts.filter((a) => a.psychologistId === p.id && a.status === 'confirmada')
    const out: Booked[] = []
    for (const day of weekDays()) {
      const free = slotsFor(p, day)
      const rnd = seeded(`${p.id}-agenda-${day.toDateString()}`)
      const pool = day.getDay() === 6 ? HOURS.slice(1, 5) : HOURS
      for (const h of pool) {
        if (!free.includes(h) && rnd() > 0.35)
          out.push({ day, slot: h, patient: PATIENTS[Math.floor(rnd() * PATIENTS.length)], modality: p.virtual && (!p.presencial || rnd() > 0.5) ? 'virtual' : 'presencial', first: rnd() > 0.85 })
      }
    }
    for (const a of mine) out.push({ day: new Date(a.date), slot: a.slot, patient: a.patientName, modality: a.modality, mine: true, first: true })
    return out
  }, [p, appts])
}

function MonthlyChart({ p }: { p: Psychologist }) {
  const [hover, setHover] = useState<number | null>(null)
  const [table, setTable] = useState(false)
  const data = useMemo(() => {
    const rnd = seeded(`${p.id}-months`)
    let base = 40 + Math.floor(rnd() * 20)
    return MONTHS.map((m) => { base = Math.max(25, base + Math.floor(rnd() * 14) - 5); return { m, v: base } })
  }, [p])
  const max = Math.ceil(Math.max(...data.map((d) => d.v)) / 20) * 20
  const W = 600, H = 220, pad = { l: 32, r: 8, t: 16, b: 24 }
  const bw = (W - pad.l - pad.r) / data.length
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / max)
  const ticks = [0, max / 2, max]

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-semibold">Consultas atendidas por mes · 2026</h2>
          <p className="text-sm text-slate-500">Total del año: <b className="text-slate-800">{data.reduce((s, d) => s + d.v, 0)}</b> sesiones</p>
        </div>
        <button onClick={() => setTable(!table)} className="text-xs font-semibold text-brand-700">{table ? 'Ver gráfico' : 'Ver tabla'}</button>
      </div>
      {table ? (
        <table className="mt-4 w-full text-sm">
          <thead><tr className="text-left text-slate-500"><th className="font-medium py-1">Mes</th><th className="font-medium py-1 text-right">Consultas</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.m} className="border-t border-slate-100"><td className="py-1 capitalize">{d.m}</td><td className="py-1 text-right tabular-nums">{d.v}</td></tr>)}</tbody>
        </table>
      ) : (
        <div className="relative mt-4">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Consultas atendidas por mes">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e2e8f0" strokeDasharray={t === 0 ? undefined : '3 3'} />
                <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#64748b">{t}</text>
              </g>
            ))}
            {data.map((d, i) => {
              const x = pad.l + i * bw
              const bh = y(0) - y(d.v)
              const w = Math.min(28, bw - 6)
              const bx = x + (bw - w) / 2
              const r = 4
              return (
                <g key={d.m} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                  <rect x={x} y={pad.t} width={bw} height={H - pad.t - pad.b} fill="transparent" />
                  <path
                    d={`M${bx},${y(0)} V${y(d.v) + r} Q${bx},${y(d.v)} ${bx + r},${y(d.v)} H${bx + w - r} Q${bx + w},${y(d.v)} ${bx + w},${y(d.v) + r} V${y(0)} Z`}
                    fill={hover === null || hover === i ? '#0284c7' : '#bae6fd'}
                    style={{ transition: 'fill .15s' }}
                  />
                  <text x={x + bw / 2} y={H - 8} textAnchor="middle" fontSize="10" fill="#64748b">{d.m}</text>
                  {i === data.length - 1 && hover === null && bh > 0 && (
                    <text x={x + bw / 2} y={y(d.v) - 6} textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">{d.v}</text>
                  )}
                </g>
              )
            })}
          </svg>
          {hover !== null && (
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-lg bg-slate-900 text-white text-xs px-2.5 py-1.5 shadow-lg whitespace-nowrap"
              style={{ left: `${((pad.l + hover * bw + bw / 2) / W) * 100}%`, top: `${(y(data[hover].v) / H) * 100}%`, marginTop: -6 }}
            >
              <span className="capitalize">{data[hover].m}</span>: <b>{data[hover].v}</b> consultas
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function VideoCard({ p }: { p: Psychologist }) {
  const saved = useStore((s) => s.videos[p.id] ?? '')
  const [draft, setDraft] = useState<{ id: string; url: string } | null>(null)
  const url = draft?.id === p.id ? draft.url : saved
  const valid = !url || !!parseVideo(url)
  const dirty = url !== saved

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6">
      <h2 className="font-semibold flex items-center gap-2"><PlayCircle size={16} className="text-brand-600" /> Video de presentación</h2>
      <p className="mt-1 text-sm text-slate-500">1 a 2 minutos: quién sos, cómo trabajás y qué esperar de la primera sesión. Los perfiles con video generan más confianza.</p>
      <form
        className="mt-3 flex flex-col sm:flex-row gap-2"
        onSubmit={(e) => { e.preventDefault(); if (valid) { setVideo(p.id, url.trim()); setDraft(null) } }}
      >
        <input
          type="url"
          value={url}
          onChange={(e) => setDraft({ id: p.id, url: e.target.value })}
          placeholder="https://youtu.be/… o https://vimeo.com/…"
          className={`flex-1 rounded-xl border px-3 py-2 text-sm ${valid ? 'border-slate-200' : 'border-rose-400'}`}
          aria-invalid={!valid}
        />
        <button disabled={!dirty || !valid} className="rounded-xl bg-brand-700 disabled:bg-slate-300 text-white px-4 py-2 text-sm font-semibold">Guardar</button>
        {saved && <button type="button" onClick={() => { setVideo(p.id, ''); setDraft(null) }} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold">Quitar</button>}
      </form>
      {!valid && <p className="mt-1 text-xs text-rose-600">Pegá un enlace https de YouTube, Vimeo o un archivo .mp4.</p>}
      {saved && !dirty && <div className="mt-4"><VideoPlayer url={saved} title={`Video de presentación de ${p.name}`} /></div>}
    </div>
  )
}

export default function Dashboard() {
  const all = getAll()
  const [pid, setPid] = useState(all[0].id)
  const p = getById(pid)!
  const agenda = useAgenda(p)
  const days = weekDays()
  const today = new Date().toDateString()
  const todayList = agenda.filter((a) => a.day.toDateString() === today).sort((a, b) => a.slot.localeCompare(b.slot))
  const now = new Date()
  const upcoming = agenda.filter((a) => a.day.toDateString() === today ? Number(a.slot.slice(0, 2)) >= now.getHours() : a.day > now).sort((a, b) => a.day.getTime() - b.day.getTime() || a.slot.localeCompare(b.slot))
  const week = agenda.length
  const rnd = seeded(`${p.id}-kpi`)
  const views = 300 + Math.floor(rnd() * 900)
  const income = week * p.price * 4
  const hasVideo = useStore((s) => !!s.videos[p.id])
  const registrations = useStore((s) => s.registrations)
  const myEvents = eventsBy(p.id)

  const checklist = [
    ['Foto de perfil profesional', false],
    ['Biografía completa', true],
    ['Especialidades y enfoques', true],
    ['Tarifas publicadas', true],
    ['Video de presentación', hasVideo],
    ['Colegiatura verificada', p.verified],
  ] as const
  const done = checklist.filter((c) => c[1]).length

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="rounded-2xl bg-amber-50 border border-amber-100 px-4 py-2.5 text-sm text-amber-900 flex flex-wrap gap-2 items-center">
        <b>Modo demo.</b> Elegí con qué perfil querés ver el panel:
        <select value={pid} onChange={(e) => setPid(e.target.value)} className="rounded-lg border border-amber-200 bg-white px-2 py-1">
          {all.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
        <span className="text-amber-700">Las citas que reserves como paciente aparecen aquí.</span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Avatar p={p} size={56} />
        <div>
          <p className="text-sm text-slate-500 first-letter:uppercase">{fmtDate(new Date())}</p>
          <h1 className="text-2xl font-bold">¡Hola, {p.name.split(' ')[0]}! 👋</h1>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="relative p-2.5 rounded-xl border border-slate-200 bg-white" aria-label="Notificaciones"><Bell size={18} /><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" /></button>
          <Link to={`/psicologo/${p.id}`} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold"><Eye size={16} /> Ver mi perfil público</Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          [CalendarDays, 'Citas esta semana', String(week), `${todayList.length} hoy`],
          [Wallet, 'Ingresos estimados (mes)', crc(income), '+12% vs. mes anterior'],
          [TrendingUp, 'Visitas al perfil (30 d)', views.toLocaleString('es-CR'), `${Math.round(views * 0.08)} clics en "Agendar"`],
          [Star, 'Calificación', String(p.rating), `${p.reviewCount} opiniones`],
        ].map(([Icon, label, value, sub]) => {
          const I = Icon as typeof Star
          return (
            <div key={label as string} className="rounded-3xl bg-white border border-slate-200 p-5">
              <div className="flex items-center gap-2 text-sm text-slate-500"><I size={16} className="text-brand-600" /> {label as string}</div>
              <div className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">{value as string}</div>
              <div className="text-xs text-slate-500 mt-1">{sub as string}</div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="space-y-6 min-w-0">
          {/* agenda semanal */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold">Agenda de la semana</h2>
            <div className="mt-4 overflow-x-auto scrollbar-thin">
              <div className="grid min-w-[640px]" style={{ gridTemplateColumns: '56px repeat(6, 1fr)' }}>
                <div />
                {days.map((d) => (
                  <div key={d.toISOString()} className={`text-center text-xs pb-2 ${d.toDateString() === today ? 'text-brand-700 font-bold' : 'text-slate-500'}`}>
                    {d.toLocaleDateString('es-CR', { weekday: 'short' })} {d.getDate()}
                  </div>
                ))}
                {HOURS.map((h) => (
                  <div key={h} className="contents">
                    <div className="text-[11px] text-slate-400 pr-2 text-right pt-1 border-t border-slate-100">{h}</div>
                    {days.map((d) => {
                      const b = agenda.find((a) => a.day.toDateString() === d.toDateString() && a.slot === h)
                      const free = slotsFor(p, d).includes(h)
                      return (
                        <div key={d.toISOString() + h} className="border-t border-l border-slate-100 p-0.5 h-11">
                          {b ? (
                            <div className={`h-full rounded-md px-1.5 py-0.5 text-[11px] leading-tight overflow-hidden ${b.mine ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-300' : b.modality === 'virtual' ? 'bg-sky-50 text-sky-900' : 'bg-brand-50 text-brand-900'}`}>
                              <div className="font-semibold truncate">{b.patient}</div>
                              <div className="opacity-70">{b.modality === 'virtual' ? 'En línea' : 'Presencial'}</div>
                            </div>
                          ) : free ? (
                            <div className="h-full rounded-md border border-dashed border-slate-200 text-[10px] text-slate-400 grid grid-cols-1 place-items-center">libre</div>
                          ) : null}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-brand-50 border border-brand-200" /> Presencial</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-sky-50 border border-sky-200" /> En línea</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-100 border border-amber-300" /> Reservada por vos (demo)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded border border-dashed border-slate-300" /> Espacio libre</span>
            </div>
          </div>

          <MonthlyChart p={p} />

          <VideoCard p={p} />

          {/* opiniones recientes */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold">Opiniones recientes</h2>
            <ul className="mt-3 divide-y divide-slate-100">
              {p.reviews.slice(0, 3).map((r) => (
                <li key={r.id} className="py-3">
                  <div className="flex items-center gap-2 text-sm"><b>{r.author}</b> <Stars value={r.rating} size={12} /></div>
                  <p className="text-sm text-slate-600 mt-1">{r.text}</p>
                  <button className="mt-1 text-xs font-semibold text-brand-700">Responder</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {/* próximas */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold">Próximas citas</h2>
            <ul className="mt-3 space-y-3">
              {upcoming.slice(0, 6).map((a, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-12 text-center rounded-xl bg-slate-50 py-1">
                    <div className="text-[10px] uppercase text-slate-500">{a.day.toLocaleDateString('es-CR', { weekday: 'short' })}</div>
                    <div className="text-sm font-bold">{a.slot}</div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold truncate">{a.patient} {a.mine && <span className="text-amber-600">★</span>}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                      {a.modality === 'virtual' ? <><Monitor size={12} /> En línea</> : 'Presencial'} {a.first && '· 1ª vez'}
                    </div>
                  </div>
                  {a.modality === 'virtual' && <button className="text-xs font-semibold text-brand-700">Unirse</button>}
                </li>
              ))}
              {upcoming.length === 0 && <li className="text-sm text-slate-500">No hay citas próximas.</li>}
            </ul>
          </div>

          {/* trayectoria */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold flex items-center gap-2"><Users size={16} className="text-brand-600" /> Tu trayectoria en Sereno</h2>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[[p.stats.patients, 'personas'], [p.stats.completed, 'con alta'], [p.stats.sessions, 'sesiones']].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-slate-50 py-2">
                  <dt className="text-lg font-bold tabular-nums">{v.toLocaleString('es-CR')}</dt>
                  <dd className="text-[11px] text-slate-500">{l}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-slate-500">Se calcula con tus citas. Marcá “Dar de alta” al cerrar un proceso para que cuente como finalizado.</p>
          </div>

          {/* talleres */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold flex items-center gap-2"><HeartHandshake size={16} className="text-brand-600" /> Tus talleres y cursos</h2>
            {myEvents.length ? (
              <ul className="mt-3 space-y-3 text-sm">
                {myEvents.map((e) => {
                  const mine = registrations.filter((r) => r.eventId === e.id).length
                  const taken = e.seats - e.seatsLeft + mine
                  return (
                    <li key={e.id} className="rounded-xl bg-slate-50 p-3">
                      <div className="text-xs text-slate-500">{kindLabel(e.kind)} · {e.date.toLocaleDateString('es-CR', { day: 'numeric', month: 'short' })}</div>
                      <div className="font-semibold leading-snug">{e.title}</div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-brand-600" style={{ width: `${Math.min(100, (taken / e.seats) * 100)}%` }} /></div>
                      <div className="mt-1 text-xs text-slate-500">{taken} de {e.seats} inscritos {mine > 0 && <span className="text-amber-600">(incluye el tuyo, demo)</span>}</div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-500">Todavía no publicaste talleres. Los eventos aparecen en tu perfil y en la sección Talleres y cursos.</p>
            )}
            <Link to="/eventos" className="mt-3 inline-block text-xs font-semibold text-brand-700">Ver la sección de eventos →</Link>
          </div>

          {/* mensajes */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold flex items-center gap-2"><MessageSquare size={16} /> Mensajes nuevos <span className="ml-auto rounded-full bg-rose-500 text-white text-xs px-2">3</span></h2>
            <ul className="mt-3 space-y-3 text-sm">
              {[
                ['Laura G.', '¿Atiende los sábados en la mañana?', 'hace 20 min'],
                ['Marco T.', 'Hola, quería consultar si emite factura para el seguro.', 'hace 2 h'],
                ['Ana R.', '¿Trabaja con adolescentes de 14 años?', 'ayer'],
              ].map(([n, m, t]) => (
                <li key={n} className="rounded-xl bg-slate-50 p-3">
                  <div className="flex justify-between"><b>{n}</b><span className="text-xs text-slate-400">{t}</span></div>
                  <p className="text-slate-600 mt-0.5">{m}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* completitud */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold">Tu perfil está al {Math.round((done / checklist.length) * 100)}%</h2>
            <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-brand-600 rounded-full" style={{ width: `${(done / checklist.length) * 100}%` }} /></div>
            <ul className="mt-4 space-y-2 text-sm">
              {checklist.map(([l, ok]) => (
                <li key={l} className="flex items-center gap-2">
                  {ok ? <CheckCircle2 size={16} className="text-brand-600" /> : <Circle size={16} className="text-slate-300" />}
                  <span className={ok ? 'text-slate-500 line-through' : 'text-slate-800'}>{l}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">Los perfiles completos reciben hasta 3 veces más solicitudes.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
