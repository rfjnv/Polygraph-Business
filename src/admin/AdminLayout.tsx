import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  FileText,
  LayoutGrid,
  LogOut,
  MessageSquare,
  Package,
  PenLine,
  Settings2,
  Users,
} from 'lucide-react'
import { getSupabase } from '../lib/supabase'
import { useAdminCtx } from './AdminContext'

type NavItem = { to: string; end?: boolean; label: string; icon: React.ComponentType<{ className?: string }> }

const baseNavItems: NavItem[] = [
  { to: '/admin', end: true, label: 'Обзор', icon: LayoutGrid },
  { to: '/admin/inquiries', label: 'Заявки', icon: MessageSquare },
  { to: '/admin/content', label: 'Тексты', icon: FileText },
  { to: '/admin/products', label: 'Продукция', icon: Package },
  { to: '/admin/services', label: 'Услуги', icon: Settings2 },
  { to: '/admin/blog', label: 'Блог', icon: PenLine },
]

const superadminNavItems: NavItem[] = [
  { to: '/admin/users', label: 'Пользователи', icon: Users },
]

export function AdminLayout() {
  const navigate = useNavigate()
  const { role, email } = useAdminCtx()

  const navItems = [
    ...baseNavItems,
    ...(role === 'superadmin' ? superadminNavItems : []),
  ]

  const handleLogout = async () => {
    const supabase = getSupabase()
    if (supabase) await supabase.auth.signOut()
    navigate('/admin')
  }

  return (
    <div className="min-h-screen">
      <div className="hero-orb left-[-8rem] top-[-6rem] h-[16rem] w-[16rem] bg-accent/20" />
      <div className="container-shell relative z-10 py-6 lg:py-8">

        {/* Header */}
        <div className="glass-panel rounded-[1.75rem] p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-accent">Polygraph Business</div>
            <h1 className="text-xl font-semibold text-white mt-1">Панель управления</h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Role badge */}
            <span className={`text-xs px-2.5 py-1 rounded-full border font-medium uppercase tracking-wide ${
              role === 'superadmin'
                ? 'border-accent/30 bg-accent/10 text-accent'
                : 'border-white/12 bg-white/6 text-muted'
            }`}>
              {role === 'superadmin' ? 'Суперадмин' : 'Админ'}
            </span>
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
          {/* Sidebar */}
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
            {/* User info */}
            <div className="mt-3 border-t border-white/8 pt-3 px-3 text-xs text-muted truncate">
              {email}
            </div>
          </nav>

          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
