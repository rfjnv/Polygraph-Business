import { useEffect, useState } from 'react'
import { dictionaries, type Dictionary } from '../data/dictionaries'
import { mergeRemoteIntoDictionary } from '../lib/contentUtils'
import { getSupabase, isSupabaseConfigured, type BlogPostRow, type ContentRow, type ProductRow, type ServiceRow } from '../lib/supabase'
import type { Locale } from '../types'

export type ContentSource = 'fallback' | 'supabase'

export type UseContentResult = {
  content: Dictionary
  loading: boolean
  source: ContentSource
  refresh: () => void
}

export function useContent(locale: Locale): UseContentResult {
  const fallback = dictionaries[locale]
  const [content, setContent] = useState<Dictionary>(fallback)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [source, setSource] = useState<ContentSource>('fallback')
  const [tick, setTick] = useState(0)

  useEffect(() => {
    setContent(dictionaries[locale])
    if (!isSupabaseConfigured) {
      setLoading(false)
      setSource('fallback')
      return
    }

    const supabase = getSupabase()
    if (!supabase) {
      setLoading(false)
      setSource('fallback')
      return
    }

    let cancelled = false
    setLoading(true)

    void (async () => {
      try {
        const [contentRes, productsRes, servicesRes, blogRes] = await Promise.all([
          supabase.from('content').select('*').eq('locale', locale),
          supabase.from('products').select('*').eq('locale', locale).order('sort_order'),
          supabase.from('services').select('*').eq('locale', locale).order('sort_order'),
          supabase.from('blog_posts').select('*').eq('locale', locale).order('sort_order'),
        ])

        if (cancelled) return

        if (contentRes.error) throw contentRes.error

        const rows = (contentRes.data ?? []) as ContentRow[]
        const products = (productsRes.data ?? []) as ProductRow[]
        const services = (servicesRes.data ?? []) as ServiceRow[]
        const posts = (blogRes.data ?? []) as BlogPostRow[]

        if (rows.length === 0 && products.length === 0 && services.length === 0 && posts.length === 0) {
          setContent(fallback)
          setSource('fallback')
        } else {
          setContent(mergeRemoteIntoDictionary(fallback, rows, products, services, posts))
          setSource('supabase')
        }
      } catch {
        if (!cancelled) {
          setContent(fallback)
          setSource('fallback')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [locale, tick])

  return {
    content,
    loading,
    source,
    refresh: () => setTick((n) => n + 1),
  }
}
