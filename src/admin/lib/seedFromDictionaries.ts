import { dictionaries } from '../../data/dictionaries'
import { dictionaryToContentRows, slugify } from '../../lib/contentUtils'
import { getSupabase } from '../../lib/supabase'
import { supportedLocales } from '../../context/AppContext'
import type { Locale } from '../../types'

/** One-time import of dictionaries.ts into Supabase (admin only) */
export async function seedFromDictionaries(): Promise<{ ok: boolean; message: string }> {
  const supabase = getSupabase()
  if (!supabase) return { ok: false, message: 'Supabase не настроен' }

  try {
    for (const locale of supportedLocales as Locale[]) {
      const dict = dictionaries[locale]
      const rows = dictionaryToContentRows(locale, dict)

      const { error: contentError } = await supabase.from('content').upsert(
        rows.map((r) => ({
          locale: r.locale,
          section: r.section,
          key: r.key,
          value: r.value,
          updated_at: new Date().toISOString(),
        })),
        { onConflict: 'locale,section,key' },
      )
      if (contentError) throw contentError

      await supabase.from('products').delete().eq('locale', locale)
      if (dict.products.items.length) {
        const { error } = await supabase.from('products').insert(
          dict.products.items.map((item, i) => ({
            locale,
            name: item.name,
            category: item.category,
            sort_order: i,
          })),
        )
        if (error) throw error
      }

      await supabase.from('services').delete().eq('locale', locale)
      if (dict.services.items.length) {
        const { error } = await supabase.from('services').insert(
          dict.services.items.map((item, i) => ({
            locale,
            name: item.name,
            description: item.description,
            sort_order: i,
          })),
        )
        if (error) throw error
      }

      const posts = dict.blog.posts
      await supabase.from('blog_posts').delete().eq('locale', locale)
      if (posts.length) {
        const { error } = await supabase.from('blog_posts').insert(
          posts.map((post, i) => ({
            locale,
            title: post.title,
            slug: slugify(post.title) + (i > 0 ? `-${i}` : ''),
            body: post.excerpt,
            excerpt: post.excerpt,
            category: post.category,
            post_date: post.date,
            sort_order: i,
            published_at: new Date().toISOString(),
          })),
        )
        if (error) throw error
      }
    }

    return { ok: true, message: 'Данные из dictionaries.ts импортированы во все локали.' }
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Ошибка импорта'
    return { ok: false, message: msg }
  }
}
