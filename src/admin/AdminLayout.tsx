import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  FileText,
  LayoutGrid,
  LogOut,
  MessageSquare,
  Package,
  PenLine,
  Settings2,
} from 'lucide-react'
import { getSupabase } from '../lib/supabase'

const navItems = [
  { to: '/admin', end: true, label: 'Обзор', icon: LayoutGrid },
  { to: '/admin/content', label: 'Тексты', icon: FileText },
  { to: '/admin/products', label: 'Продукция', icon: Package },
  { to: '/admin/services', label: 'Услуги', icon: Settings2 },
  { to: '/admin/blog', label: 'Блог', icon: PenLine },
  { to: '/admin/inquiries', label: 'Заявки', icon: MessageSquare },
]

export function AdminLayout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    const supabase = getSupabase()
    if (supabase) await supabase.auth.signOut()
    navigate('/admin')
  }

  return (
    <div className="min-h-screen">
      <div className="hero-orb left-[-8rem] top-[-6rem] h-[16rem] w-[16rem] bg-accent/20" />
      <div className="container-shell relative z-10 py-6 lg:py-8">
        <div className="glass-panel rounded-[1.75rem] p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-accent">Polygraph Business</div>
            <h1 className="text-xl font-semibold text-white mt-1">Панель управления</h1>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="secondary-button text-sm" target="_blank" rel="noreferrer">
              Открыть сайт
            </a>
            <button type="button" className="secondary-button text-sm" onClick={() => void handleLogout()}>
              <LogOut className="h-4 w-4" />
              Выйти
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <nav className="glass-panel rounded-[1.5rem] p-3 h-fit">
            <ul className="grid gap-1">
              {navItems.map(({ to, end, label, icon: Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                        isActive
                          ? 'bg-accent/15 text-accent border border-accent/25'
                          : 'text-muted hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
