import { useEffect, useState } from 'react'
import { defaultProductImages, resolveImageUrl } from '../data/defaultProductImages'
import { getSupabase, isSupabaseConfigured } from '../lib/supabase'
import type { Locale } from '../types'

const defaultBlogImages = defaultProductImages.slice(0, 3)

export function useBlogImages(locale: Locale): string[] {
  const [urls, setUrls] = useState<string[]>([...defaultBlogImages])

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setUrls([...defaultBlogImages])
      return
    }

    const supabase = getSupabase()
    if (!supabase) return

    let cancelled = false

    void supabase
      .from('blog_posts')
      .select('cover_url, sort_order')
      .eq('locale', locale)
      .order('sort_order')
      .then(({ data, error }) => {
        if (cancelled || error || !data?.length) return
        setUrls(
          data.map((row, index) =>
            resolveImageUrl(row.cover_url as string | null, index),
          ),
        )
      })

    return () => {
      cancelled = true
    }
  }, [locale])

  return urls
}
