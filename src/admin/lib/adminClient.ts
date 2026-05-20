import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const serviceKey = import.meta.env.VITE_SUPABASE_SERVICE_KEY as string | undefined

export const isAdminClientConfigured = Boolean(url && serviceKey)

let adminClient: SupabaseClient | null = null

/** Admin Supabase client — bypasses RLS. Only use inside superadmin pages. */
export function getAdminClient(): SupabaseClient | null {
  if (!isAdminClientConfigured) return null
  if (!adminClient) {
    adminClient = createClient(url!, serviceKey!, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  }
  return adminClient
}
