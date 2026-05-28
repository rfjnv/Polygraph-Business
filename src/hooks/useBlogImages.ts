import { useEffect, useState } from 'react'
import { getDefaultProductImages, resolveImageUrl } from '../data/defaultProductImages'
import { useApp } from '../context/AppContext'
import { getSupabase, isSupabaseConfigured } from '../lib/supabase'
import type { Locale } from '../types'

export function useBlogImages(locale: Locale): string[] {
  const { theme } = useApp()
  const [urls, setUrls] = useState<string[]>(() => getDefaultProductImages(theme).slice(0, 3))

  useEffect(() => {
    const defaultBlogImages = getDefaultProductImages(theme).slice(0, 3)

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
        if (cancelled) return
        if (error || !data?.length) {
          setUrls([...defaultBlogImages])
          return
        }
        setUrls(
          data.map((row, index) =>
            resolveImageUrl(row.cover_url as string | null, index, theme),
          ),
        )
      })

    return () => {
      cancelled = true
    }
  }, [locale, theme])

  return urls
}
