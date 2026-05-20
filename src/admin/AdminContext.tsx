import { createContext, useContext } from 'react'
import type { Session } from '@supabase/supabase-js'

export type AdminRole = 'superadmin' | 'admin'

type AdminCtx = {
  session: Session
  role: AdminRole
  email: string
}

export const AdminContext = createContext<AdminCtx | null>(null)

export function useAdminCtx(): AdminCtx {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdminCtx must be used inside AdminGuard')
  return ctx
}

export function useAdminRole(): AdminRole {
  return useAdminCtx().role
}
