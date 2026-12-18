import { CalendarCheck, Heart, LifeBuoy, Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CRISIS_LINES } from '../data/taxonomy'
import { useStore } from '../lib/store'

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 font-bold text-lg">
      <img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" className="w-8 h-8" />
      <span className={light ? 'text-white' : 'text-slate-900'}>
        Sereno<span className="text-brand-500">.</span>
      </span>
    </Link>
  )
}

const NAV = [
  { to: '/buscar', label: 'Buscar psicólogos' },
  { to: '/test', label: 'Test de orientación' },
  { to: '/eventos', label: 'Talleres y cursos' },
  { to: '/recursos', label: 'Recursos' },
  { to: '/profesionales', label: 'Soy psicólogo/a' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const favs = useStore((s) => s.favorites.length)
  const appts = useStore((s) => s.appointments.filter((a) => a.status === 'confirmada').length)

  return (
    <header className="sticky top-0 z-[500] bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `px-3 py-2 rounded-lg text-sm font-medium ${isActive ? 'text-brand-700 bg-brand-50' : 'text-slate-600 hover:text-slate-900'}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Link to="/favoritos" className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100" aria-label="Favoritos">
            <Heart size={20} />
            {favs > 0 && <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] grid grid-cols-1 place-items-center">{favs}</span>}
          </Link>
          <Link to="/mis-citas" className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100" aria-label="Mis citas">
            <CalendarCheck size={20} />
            {appts > 0 && <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-brand-600 text-white text-[10px] grid grid-cols-1 place-items-center">{appts}</span>}
          </Link>
          <Link to="/panel" className="hidden sm:inline-flex ml-2 px-4 py-2 rounded-xl bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800">
            Panel profesional
          </Link>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menú">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col" onClick={() => setOpen(false)}>
          {[...NAV, { to: '/panel', label: 'Panel profesional' }, { to: '/mis-citas', label: 'Mis citas' }].map((n) => (
            <NavLink key={n.to} to={n.to} className="py-2.5 font-medium text-slate-700">{n.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

function CrisisBar() {
  return (
    <div className="bg-rose-50 border-b-2 border-rose-200 text-rose-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center gap-x-4 gap-y-2 flex-wrap">
        <span className="flex items-center gap-2 text-base sm:text-lg font-bold">
          <LifeBuoy size={22} className="shrink-0 text-rose-600" /> ¿Estás en crisis? Llamá ahora:
        </span>
        <Link to="/recursos#crisis" className="ml-auto md:order-last text-sm font-semibold underline underline-offset-2 hover:no-underline whitespace-nowrap">Más ayuda →</Link>
        <div className="w-full md:w-auto grid grid-cols-3 md:flex gap-2">
          {CRISIS_LINES.map((c) => (
            <a
              key={c.number}
              href={`tel:${c.tel}`}
              className={`flex flex-col md:flex-row items-center justify-center md:gap-2 rounded-xl px-2 md:px-3.5 py-1.5 md:py-2 font-semibold shadow-sm transition hover:-translate-y-px ${c.urgent ? 'bg-rose-600 text-white hover:bg-rose-700' : 'bg-white text-rose-950 ring-1 ring-rose-200 hover:ring-rose-400'}`}
            >
              <span className="flex items-center gap-1 text-[11px] md:text-base font-normal opacity-90 whitespace-nowrap"><Phone size={14} className="shrink-0" /> {c.short}</span>
              <b className="text-sm md:text-lg tabular-nums whitespace-nowrap">{c.number}</b>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100/80 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm">La forma más fácil de encontrar psicólogos en Costa Rica, presencial o en línea.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Pacientes</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/buscar" className="hover:text-white">Buscar psicólogos</Link></li>
            <li><Link to="/test" className="hover:text-white">Test de orientación</Link></li>
            <li><Link to="/mis-citas" className="hover:text-white">Mis citas</Link></li>
            <li><Link to="/eventos" className="hover:text-white">Talleres y grupos</Link></li>
            <li><Link to="/recursos" className="hover:text-white">Recursos y guías</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Profesionales</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/profesionales" className="hover:text-white">Unirme a Sereno</Link></li>
            <li><Link to="/eventos?para=profesionales" className="hover:text-white">Cursos y congresos</Link></li>
            <li><Link to="/panel" className="hover:text-white">Panel profesional (demo)</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Por provincia</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {['San José', 'Alajuela', 'Cartago', 'Heredia', 'Guanacaste', 'Puntarenas', 'Limón'].map((p) => (
              <li key={p}><Link to={`/buscar?provincia=${encodeURIComponent(p)}`} className="hover:text-white">{p}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 text-xs py-5 text-center px-4">
        Versión de demostración · Todos los perfiles, opiniones y citas son ficticios · Fotos de referencia: randomuser.me · Sereno no sustituye la atención de emergencia.
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="min-h-screen flex flex-col">
      <CrisisBar />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      {pathname !== '/buscar' && <Footer />}
    </div>
  )
}
