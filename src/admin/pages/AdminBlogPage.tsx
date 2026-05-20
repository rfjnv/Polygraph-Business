import { useCallback, useEffect, useState } from 'react'
import { Plus, Save, Trash2 } from 'lucide-react'
import { LocaleTabs } from '../components/LocaleTabs'
import { AdminField } from '../components/AdminField'
import { ImageUploader } from '../components/ImageUploader'
import { slugify } from '../../lib/contentUtils'
import { getSupabase, type BlogPostRow } from '../../lib/supabase'
import type { Locale } from '../../types'

type EditablePost = BlogPostRow | {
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
  _isNew?: boolean
}

export function AdminBlogPage() {
  const [locale, setLocale] = useState<Locale>('ru')
  const [posts, setPosts] = useState<EditablePost[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const load = useCallback(async () => {
    const supabase = getSupabase()
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('locale', locale)
      .order('sort_order')
    setPosts((data ?? []) as BlogPostRow[])
    setLoading(false)
  }, [locale])

  useEffect(() => {
    void load()
  }, [load])

  const addPost = () => {
    setPosts((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}`,
        locale,
        title: '',
        slug: '',
        body: '',
        cover_url: null,
        category: '',
        excerpt: '',
        post_date: new Date().toLocaleDateString('ru-RU'),
        published_at: new Date().toISOString(),
        sort_order: prev.length,
        _isNew: true,
      },
    ])
  }

  const updatePost = (id: string, patch: Partial<EditablePost>) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p
        const next = { ...p, ...patch }
        if (patch.title && !patch.slug && ('_isNew' in next && next._isNew)) {
          next.slug = slugify(patch.title)
        }
        return next
      }),
    )
  }

  const removePost = async (post: EditablePost) => {
    if (!confirm('Удалить статью?')) return
    const supabase = getSupabase()
    if (supabase && !('_isNew' in post && post._isNew)) {
      await supabase.from('blog_posts').delete().eq('id', post.id)
    }
    setPosts((prev) => prev.filter((p) => p.id !== post.id))
  }

  const saveAll = async () => {
    const supabase = getSupabase()
    if (!supabase) return
    for (let i = 0; i < posts.length; i++) {
      const post = posts[i]!
      const slug = post.slug.trim() || slugify(post.title)
      const payload = {
        locale,
        title: post.title,
        slug,
        body: post.body,
        excerpt: post.excerpt,
        category: post.category,
        post_date: post.post_date,
        cover_url: post.cover_url,
        published_at: post.published_at ?? new Date().toISOString(),
        sort_order: i,
        updated_at: new Date().toISOString(),
      }
      if ('_isNew' in post && post._isNew) {
        const { data, error } = await supabase.from('blog_posts').insert(payload).select().single()
        if (error) {
          setMessage(error.message)
          return
        }
        post.id = (data as BlogPostRow).id
        delete (post as { _isNew?: boolean })._isNew
      } else {
        const { error } = await supabase.from('blog_posts').update(payload).eq('id', post.id)
        if (error) {
          setMessage(error.message)
          return
        }
      }
    }
    setMessage('Сохранено')
    void load()
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-[1.75rem] p-6 flex flex-wrap justify-between gap-4">
        <h2 className="text-lg font-semibold text-white">Блог</h2>
        <LocaleTabs locale={locale} onChange={setLocale} />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="secondary-button text-sm" onClick={addPost}>
          <Plus className="h-4 w-4" /> Новая статья
        </button>
        <button type="button" className="primary-button text-sm" onClick={() => void saveAll()}>
          <Save className="h-4 w-4" /> Сохранить
        </button>
      </div>
      {message ? <p className="text-sm text-accent">{message}</p> : null}

      {loading ? (
        <p className="text-muted text-sm">Загрузка…</p>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <article key={post.id} className="glass-panel rounded-[1.5rem] p-5 grid gap-4">
              <div className="flex justify-between items-start gap-4">
                <ImageUploader
                  currentUrl={post.cover_url}
                  folder="blog"
                  label="Обложка"
                  onUploaded={(url) => updatePost(post.id, { cover_url: url })}
                />
                <button
                  type="button"
                  className="secondary-button text-sm text-red-400"
                  onClick={() => void removePost(post)}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <AdminField label="Заголовок" value={post.title} onChange={(v) => updatePost(post.id, { title: v })} />
                <AdminField label="Slug (URL)" value={post.slug} onChange={(v) => updatePost(post.id, { slug: v })} />
                <AdminField label="Категория" value={post.category} onChange={(v) => updatePost(post.id, { category: v })} />
                <AdminField label="Дата" value={post.post_date} onChange={(v) => updatePost(post.id, { post_date: v })} />
              </div>
              <AdminField label="Краткое описание" value={post.excerpt} onChange={(v) => updatePost(post.id, { excerpt: v })} multiline />
              <AdminField label="Текст статьи (markdown)" value={post.body} onChange={(v) => updatePost(post.id, { body: v })} multiline />
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
