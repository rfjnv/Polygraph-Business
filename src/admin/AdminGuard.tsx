import { useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { getSupabase } from '../lib/supabase'
import { AdminLogin } from './AdminLogin'
import { AdminContext, type AdminRole } from './AdminContext'

function roleFromSession(session: Session): AdminRole | null {
  const r = session.user.user_metadata?.role
  if (r === 'superadmin' || r === 'admin') return r
  return null
}

export function AdminGuard({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null | undefined>(undefined)

  useEffect(() => {
    const supabase = getSupabase()
    if (!supabase) { setSession(null); return }

    void supabase.auth.getSession().then(({ data }) => setSession(data.session))

    const { data: sub } = supabase.auth.onAuthStateChange((_e, next) => setSession(next))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (session === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted">
        Загрузка…
      </div>
    )
  }

  if (!session) return <AdminLogin onSuccess={() => {}} />

  const role = roleFromSession(session)

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="glass-panel max-w-sm w-full rounded-[2rem] p-8 text-center">
          <p className="text-white font-semibold text-lg">Нет доступа</p>
          <p className="mt-2 text-sm text-muted">
            Ваш аккаунт не имеет роли администратора. Обратитесь к суперадмину.
          </p>
          <button
            className="mt-6 secondary-button w-full justify-center"
            onClick={() => getSupabase()?.auth.signOut()}
          >
            Выйти
          </button>
        </div>
      </div>
    )
  }

  return (
    <AdminContext.Provider value={{ session, role, email: session.user.email ?? '' }}>
      {children}
    </AdminContext.Provider>
  )
}
