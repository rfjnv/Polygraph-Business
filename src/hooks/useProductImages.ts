import { useEffect, useState } from 'react'
import { getDefaultProductImages, resolveImageUrl } from '../data/defaultProductImages'
import { useApp } from '../context/AppContext'
import { getSupabase, isSupabaseConfigured } from '../lib/supabase'
import type { Locale } from '../types'

/** Product image URLs from Supabase (by sort_order index), with static fallbacks */
export function useProductImages(locale: Locale): string[] {
  const { theme } = useApp()
  const [urls, setUrls] = useState<string[]>(() => getDefaultProductImages(theme))

  useEffect(() => {
    const fallbackImages = getDefaultProductImages(theme)

    if (!isSupabaseConfigured) {
      setUrls(fallbackImages)
      return
    }

    const supabase = getSupabase()
    if (!supabase) return

    let cancelled = false

    void supabase
      .from('products')
      .select('image_url, sort_order')
      .eq('locale', locale)
      .order('sort_order')
      .then(({ data, error }) => {
        if (cancelled) return
        if (error || !data?.length) {
          setUrls(fallbackImages)
          return
        }
        setUrls(
          data.map((row, index) =>
            resolveImageUrl(row.image_url as string | null, index, theme),
          ),
        )
      })

    return () => {
      cancelled = true
    }
  }, [locale, theme])

  return urls
}
