import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(url && anonKey)

let client: SupabaseClient | null = null

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null
  if (!client) {
    client = createClient(url!, anonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  }
  return client
}

/** @deprecated Prefer getSupabase() — throws if env vars are missing */
export const supabase = (() => {
  const c = getSupabase()
  if (!c) {
    return createClient(url ?? '', anonKey ?? '')
  }
  return c
})()

export type ContentRow = {
  id?: string
  locale: string
  section: string
  key: string
  value: string
  updated_at?: string
}

export type ProductRow = {
  id: string
  locale: string
  name: string
  category: string
  image_url: string | null
  sort_order: number
  updated_at?: string
}

export type ServiceRow = {
  id: string
  locale: string
  name: string
  description: string
  sort_order: number
  updated_at?: string
}

export type BlogPostRow = {
  id: string
  locale: string
  title: string
  slug: string
  body: string
  cover_url: string | null
  category: string
  excerpt: string
  post_date: string
  published_at: string | null
  sort_order: number
  updated_at?: string
}

/** Legacy shape used by older blog admin (date + published) */
export type BlogPost = {
  id: string
  locale: string
  category: string
  date: string
  title: string
  excerpt: string
  published: boolean
  created_at: string
}

export type InquiryRow = {
  id: string
  name: string
  company: string | null
  phone: string | null
  email: string | null
  request_type: string
  quantity: string | null
  details: string
  created_at: string
}

export type Inquiry = InquiryRow
