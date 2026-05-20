import { getSupabase, isSupabaseConfigured } from './supabase'

export type InquiryPayload = {
  name: string
  company: string
  phone: string
  email: string
  requestType: string
  quantity: string
  details: string
}

export async function saveInquiry(data: InquiryPayload): Promise<void> {
  const supabase = getSupabase()
  if (!supabase || !isSupabaseConfigured) return

  const { error } = await supabase.from('inquiries').insert({
    name: data.name.trim(),
    company: data.company.trim() || null,
    phone: data.phone.trim() || null,
    email: data.email.trim() || null,
    request_type: data.requestType,
    quantity: data.quantity.trim() || null,
    details: data.details.trim(),
  })

  if (error) throw error
}
