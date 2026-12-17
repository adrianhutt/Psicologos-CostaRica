import { useSyncExternalStore } from 'react'

/**
 * Almacenamiento local (demo). Al conectar Supabase, reemplazar estas funciones
 * por consultas a las tablas `favorites` y `appointments`.
 */

export type Appointment = {
  id: string
  psychologistId: string
  date: string // ISO del día
  slot: string
  modality: 'presencial' | 'virtual'
  reason: string
  patientName: string
  patientEmail: string
  patientPhone: string
  payment: 'sinpe' | 'tarjeta' | 'consultorio'
  price: number
  status: 'confirmada' | 'cancelada'
  createdAt: string
}

type State = { favorites: string[]; appointments: Appointment[] }

const KEY = 'sereno-demo-v1'
const listeners = new Set<() => void>()

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return { favorites: [], appointments: [] }
}

let state: State = load()

function set(next: State) {
  state = next
  localStorage.setItem(KEY, JSON.stringify(state))
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state))
}

export function toggleFavorite(id: string) {
  const has = state.favorites.includes(id)
  set({ ...state, favorites: has ? state.favorites.filter((f) => f !== id) : [...state.favorites, id] })
}

export function addAppointment(a: Omit<Appointment, 'id' | 'status' | 'createdAt'>): Appointment {
  const appt: Appointment = { ...a, id: crypto.randomUUID().slice(0, 8).toUpperCase(), status: 'confirmada', createdAt: new Date().toISOString() }
  set({ ...state, appointments: [...state.appointments, appt] })
  return appt
}

export function cancelAppointment(id: string) {
  set({ ...state, appointments: state.appointments.map((a) => (a.id === id ? { ...a, status: 'cancelada' } : a)) })
}

export function resetDemo() {
  set({ favorites: [], appointments: [] })
}
