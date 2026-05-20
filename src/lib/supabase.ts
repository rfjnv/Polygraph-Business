import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL as string,
  import.meta.env.VITE_SUPABASE_ANON_KEY as string,
)

export type Inquiry = {
  id: string
  name: string
  company: string | null
  phone: string | null
  email: string | null
  request_type: string | null
  quantity: string | null
  details: string
  created_at: string
}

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
