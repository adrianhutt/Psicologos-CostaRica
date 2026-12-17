import { ArrowLeft, Building2, CalendarCheck, CheckCircle2, CreditCard, Monitor, Smartphone, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { bookableSlots, type Psychologist } from '../data/psychologists'
import { crc, fmtDate } from '../lib/format'
import { addAppointment, type Appointment } from '../lib/store'
import { Avatar, Modal } from './ui'

type Step = 'when' | 'details' | 'pay' | 'done'

export function DayPicker({ p, value, onChange, days = 14 }: { p: Psychologist; value: Date | null; onChange: (d: Date) => void; days?: number }) {
  const list = useMemo(() => {
    const out: { d: Date; n: number }[] = []
    for (let i = 0; i < days; i++) {
      const d = new Date()
      d.setHours(0, 0, 0, 0)
      d.setDate(d.getDate() + i)
      out.push({ d, n: bookableSlots(p, d).length })
    }
    return out
  }, [p, days])
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
      {list.map(({ d, n }) => {
        const sel = value?.toDateString() === d.toDateString()
        return (
          <button
            key={d.toISOString()}
            type="button"
            disabled={n === 0}
            onClick={() => onChange(d)}
            className={`shrink-0 w-16 rounded-xl border py-2 text-center transition ${sel ? 'bg-brand-700 border-brand-700 text-white' : n === 0 ? 'border-slate-100 text-slate-300 cursor-not-allowed' : 'border-slate-200 hover:border-brand-500'}`}
          >
            <div className="text-[11px] uppercase">{d.toLocaleDateString('es-CR', { weekday: 'short' })}</div>
            <div className="text-lg font-semibold leading-tight">{d.getDate()}</div>
            <div className={`text-[10px] ${sel ? 'text-brand-100' : 'text-slate-500'}`}>{n ? `${n} esp.` : '—'}</div>
          </button>
        )
      })}
    </div>
  )
}

export function SlotPicker({ p, day, value, onChange }: { p: Psychologist; day: Date; value: string; onChange: (s: string) => void }) {
  const slots = bookableSlots(p, day)
  return (
    <div className="grid grid-cols-4 gap-2">
      {slots.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          className={`rounded-lg border py-2 text-sm font-medium ${value === s ? 'bg-brand-700 border-brand-700 text-white' : 'border-slate-200 hover:border-brand-500'}`}
        >
          {s}
        </button>
      ))}
    </div>
  )
}

export default function BookingModal({
  p,
  open,
  onClose,
  initialDay,
  initialSlot,
}: {
  p: Psychologist
  open: boolean
  onClose: () => void
  initialDay?: Date | null
  initialSlot?: string
}) {
  const [step, setStep] = useState<Step>(initialDay && initialSlot ? 'details' : 'when')
  const [modality, setModality] = useState<'presencial' | 'virtual'>(p.presencial ? 'presencial' : 'virtual')
  const [day, setDay] = useState<Date | null>(initialDay ?? null)
  const [slot, setSlot] = useState(initialSlot ?? '')
  const [reason, setReason] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [firstTime, setFirstTime] = useState(true)
  const [payment, setPayment] = useState<Appointment['payment']>('sinpe')
  const [result, setResult] = useState<Appointment | null>(null)

  const price = p.firstSessionDiscount && firstTime ? Math.round((p.price * 0.8) / 500) * 500 : p.price

  const confirm = () => {
    const a = addAppointment({
      psychologistId: p.id, date: day!.toISOString(), slot, modality, reason,
      patientName: name, patientEmail: email, patientPhone: phone, payment, price,
    })
    setResult(a)
    setStep('done')
  }

  const back = () => setStep(step === 'pay' ? 'details' : 'when')

  return (
    <Modal open={open} onClose={onClose}>
      <div className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center gap-3 z-10">
        {step !== 'when' && step !== 'done' && (
          <button onClick={back} className="p-1 -ml-1 rounded-lg hover:bg-slate-100" aria-label="Atrás"><ArrowLeft size={20} /></button>
        )}
        <Avatar p={p} size={40} />
        <div className="min-w-0">
          <div className="font-semibold truncate">{p.name}</div>
          <div className="text-xs text-slate-500">{p.sessionMinutes} min · {crc(p.price)}</div>
        </div>
        <button onClick={onClose} className="ml-auto p-1 rounded-lg hover:bg-slate-100" aria-label="Cerrar"><X size={20} /></button>
      </div>

      {step !== 'done' && (
        <div className="px-5 pt-4 flex gap-1.5">
          {(['when', 'details', 'pay'] as Step[]).map((s, i) => (
            <div key={s} className={`h-1.5 flex-1 rounded-full ${['when', 'details', 'pay'].indexOf(step) >= i ? 'bg-brand-600' : 'bg-slate-200'}`} />
          ))}
        </div>
      )}

      <div className="p-5">
        {step === 'when' && (
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold mb-2">Modalidad</h3>
              <div className="grid grid-cols-2 gap-2">
                {([['presencial', 'Presencial', Building2, p.presencial], ['virtual', 'En línea', Monitor, p.virtual]] as const).map(([v, label, Icon, ok]) => (
                  <button
                    key={v}
                    disabled={!ok}
                    onClick={() => setModality(v)}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-medium ${modality === v ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-slate-200'} ${!ok ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    <Icon size={18} /> {label}
                  </button>
                ))}
              </div>
              {modality === 'presencial' && <p className="text-xs text-slate-500 mt-2">📍 {p.address}</p>}
              {modality === 'virtual' && <p className="text-xs text-slate-500 mt-2">Recibirás un enlace seguro de videollamada por correo.</p>}
            </div>
            <div>
              <h3 className="font-semibold mb-2">Elegí el día</h3>
              <DayPicker p={p} value={day} onChange={(d) => { setDay(d); setSlot('') }} />
            </div>
            {day && (
              <div>
                <h3 className="font-semibold mb-2 first-letter:uppercase">{fmtDate(day)}</h3>
                <SlotPicker p={p} day={day} value={slot} onChange={setSlot} />
              </div>
            )}
            <button disabled={!day || !slot} onClick={() => setStep('details')} className="w-full rounded-xl bg-brand-700 text-white py-3 font-semibold disabled:opacity-40">
              Continuar
            </button>
          </div>
        )}

        {step === 'details' && (
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep('pay') }}>
            <div className="rounded-xl bg-brand-50 text-brand-900 text-sm p-3 first-letter:uppercase">
              {fmtDate(day!)} · {slot} · {modality === 'presencial' ? 'Presencial' : 'En línea'}
            </div>
            <label className="block">
              <span className="text-sm font-medium">Nombre completo</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 focus:outline-brand-600" />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm font-medium">Correo</span>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Teléfono</span>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="8888-8888" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-medium">Motivo de consulta <span className="text-slate-400 font-normal">(opcional, confidencial)</span></span>
              <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" placeholder="Contale brevemente qué te gustaría trabajar…" />
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={firstTime} onChange={(e) => setFirstTime(e.target.checked)} className="accent-brand-700 w-4 h-4" />
              Es mi primera cita con {p.name.split(' ')[0]}
            </label>
            <button className="w-full rounded-xl bg-brand-700 text-white py-3 font-semibold">Continuar al pago</button>
          </form>
        )}

        {step === 'pay' && (
          <div className="space-y-4">
            <h3 className="font-semibold">Método de pago</h3>
            {([
              ['sinpe', 'SINPE Móvil', 'Pagá al instante desde tu banco', Smartphone],
              ['tarjeta', 'Tarjeta de crédito o débito', 'Visa, Mastercard, Amex', CreditCard],
              ['consultorio', 'Pagar en la cita', 'Efectivo o datáfono en consulta', Building2],
            ] as const).map(([v, label, sub, Icon]) => (
              <button key={v} onClick={() => setPayment(v)} className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left ${payment === v ? 'border-brand-600 bg-brand-50' : 'border-slate-200'}`}>
                <Icon size={22} className="text-brand-700" />
                <div><div className="font-medium text-sm">{label}</div><div className="text-xs text-slate-500">{sub}</div></div>
              </button>
            ))}
            {payment === 'sinpe' && (
              <div className="rounded-xl border border-dashed border-slate-300 p-3 text-sm text-slate-600">
                Demo: en producción aquí se mostraría el número SINPE del profesional y se validaría el comprobante.
              </div>
            )}
            <div className="rounded-xl bg-slate-50 p-4 text-sm space-y-1">
              <div className="flex justify-between"><span>Sesión ({p.sessionMinutes} min)</span><span>{crc(p.price)}</span></div>
              {price !== p.price && <div className="flex justify-between text-amber-700"><span>Descuento primera sesión</span><span>-{crc(p.price - price)}</span></div>}
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-slate-200"><span>Total</span><span>{crc(price)}</span></div>
            </div>
            <button onClick={confirm} className="w-full rounded-xl bg-brand-700 text-white py-3 font-semibold">Confirmar cita</button>
            <p className="text-[11px] text-center text-slate-500">Cancelación gratuita hasta 24 horas antes. Es una demo: no se hace ningún cobro real.</p>
          </div>
        )}

        {step === 'done' && result && (
          <div className="text-center py-4">
            <CheckCircle2 size={56} className="mx-auto text-brand-600" />
            <h3 className="mt-3 text-xl font-bold">¡Cita confirmada!</h3>
            <p className="text-slate-600 mt-1 first-letter:uppercase">{fmtDate(day!)} a las {slot}</p>
            <p className="text-sm text-slate-500 mt-1">Código de reserva <b className="text-slate-800">{result.id}</b></p>
            <p className="text-sm text-slate-500 mt-3">Te enviamos la confirmación a {email} y un recordatorio por WhatsApp 24 h antes (simulado).</p>
            <div className="mt-6 flex gap-2 justify-center">
              <Link to="/mis-citas" onClick={onClose} className="inline-flex items-center gap-2 rounded-xl bg-brand-700 text-white px-4 py-2.5 font-semibold text-sm">
                <CalendarCheck size={18} /> Ver mis citas
              </Link>
              <button onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 font-semibold text-sm">Cerrar</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}
