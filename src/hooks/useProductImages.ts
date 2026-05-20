import { useEffect, useState } from 'react'
import { defaultProductImages, resolveImageUrl } from '../data/defaultProductImages'
import { getSupabase, isSupabaseConfigured } from '../lib/supabase'
import type { Locale } from '../types'

/** Product image URLs from Supabase (by sort_order index), with static fallbacks */
export function useProductImages(locale: Locale): string[] {
  const [urls, setUrls] = useState<string[]>([...defaultProductImages])

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setUrls([...defaultProductImages])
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
        if (cancelled || error || !data?.length) return
        setUrls(
          data.map((row, index) =>
            resolveImageUrl(row.image_url as string | null, index),
          ),
        )
      })

    return () => {
      cancelled = true
    }
  }, [locale])

  return urls
}
