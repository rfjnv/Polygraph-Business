import { useEffect, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { BookOpen, Inbox, LogOut, PenLine, Plus, Trash2, X } from 'lucide-react'
import { supabase, type BlogPost, type Inquiry } from '../lib/supabase'

// ─── Login ─────────────────────────────────────────────────────────────────────

function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center" style={{ background: 'var(--page-bg)' }}>
      <div className="glass-panel w-full max-w-sm rounded-[2rem] p-8">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/10">
          <img src="/logo-for-applications.png" alt="" className="h-full w-full object-contain" />
        </div>
        <h1 className="text-center text-lg font-semibold text-white">Polygraph Business</h1>
        <p className="mt-1 text-center text-sm text-muted">Панель управления</p>
        <form onSubmit={handleLogin} className="mt-7 grid gap-4">
          <label className="field-shell">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />
          </label>
          <label className="field-shell">
            <span>Пароль</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" className="primary-button justify-center" disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>
      </div>
    </div>
  )
}

// ─── Inquiries Tab ─────────────────────────────────────────────────────────────

function InquiriesTab() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setInquiries(data)
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Заявки {!loading && `(${inquiries.length})`}</h2>
      </div>

      {loading ? (
        <div className="py-12 text-center text-muted">Загрузка...</div>
      ) : inquiries.length === 0 ? (
        <div className="glass-panel rounded-[1.5rem] p-12 text-center text-muted">Заявок пока нет</div>
      ) : (
        <div className="grid gap-4">
          {inquiries.map((inq) => (
            <div key={inq.id} className="glass-panel rounded-[1.5rem] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-semibold text-white">{inq.name}</div>
                  {inq.company && <div className="text-sm text-muted">{inq.company}</div>}
                </div>
                <div className="shrink-0 text-xs text-muted">
                  {new Date(inq.created_at).toLocaleString('ru-RU')}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                {inq.phone && <span>📞 {inq.phone}</span>}
                {inq.email && <span>✉️ {inq.email}</span>}
                {inq.request_type && <span>📦 {inq.request_type}</span>}
                {inq.quantity && <span>⚖️ {inq.quantity}</span>}
              </div>
              {inq.details && (
                <div className="mt-3 rounded-xl border border-white/6 bg-white/3 p-3 text-sm text-white/80">
                  {inq.details}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Blog Tab ──────────────────────────────────────────────────────────────────

type BlogFormState = {
  locale: string
  category: string
  date: string
  title: string
  excerpt: string
  published: boolean
}

const EMPTY_POST: BlogFormState = {
  locale: 'ru',
  category: '',
  date: '',
  title: '',
  excerpt: '',
  published: true,
}

function BlogTab() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<BlogPost | null>(null)
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState<BlogFormState>(EMPTY_POST)
  const [saving, setSaving] = useState(false)
  const [filterLocale, setFilterLocale] = useState('ru')

  const fetchPosts = async () => {
    const { data } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
    if (data) setPosts(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const openCreate = () => {
    setForm({ ...EMPTY_POST, locale: filterLocale })
    setCreating(true)
    setEditing(null)
  }

  const openEdit = (post: BlogPost) => {
    setForm({
      locale: post.locale,
      category: post.category,
      date: post.date,
      title: post.title,
      excerpt: post.excerpt,
      published: post.published,
    })
    setEditing(post)
    setCreating(false)
  }

  const closeForm = () => {
    setCreating(false)
    setEditing(null)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    if (editing) {
      await supabase.from('blog_posts').update(form).eq('id', editing.id)
    } else {
      await supabase.from('blog_posts').insert(form)
    }
    await fetchPosts()
    setSaving(false)
    closeForm()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить эту статью?')) return
    await supabase.from('blog_posts').delete().eq('id', id)
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }

  const filtered = posts.filter((p) => p.locale === filterLocale)
  const showForm = creating || editing !== null

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-white">Блог</h2>
        <div className="flex items-center gap-3">
          <div className="flex overflow-hidden rounded-xl border border-white/10 text-sm">
            {(['ru', 'uz', 'en'] as const).map((loc) => (
              <button
                key={loc}
                onClick={() => setFilterLocale(loc)}
                className={`px-3 py-1.5 transition-colors ${filterLocale === loc ? 'bg-accent text-white' : 'text-muted hover:text-white'}`}
              >
                {loc.toUpperCase()}
              </button>
            ))}
          </div>
          <button onClick={openCreate} className="primary-button">
            <Plus className="h-4 w-4" />
            Добавить
          </button>
        </div>
      </div>

      {showForm && (
        <div className="glass-panel mb-6 rounded-[1.5rem] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold text-white">{editing ? 'Редактировать статью' : 'Новая статья'}</h3>
            <button onClick={closeForm} className="text-muted transition-colors hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </div>
          <form onSubmit={handleSave} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="field-shell">
                <span>Язык</span>
                <select value={form.locale} onChange={(e) => setForm((s) => ({ ...s, locale: e.target.value }))}>
                  <option value="ru">RU — Русский</option>
                  <option value="uz">UZ — Uzbek</option>
                  <option value="en">EN — English</option>
                </select>
              </label>
              <label className="field-shell">
                <span>Категория</span>
                <input
                  value={form.category}
                  onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
                  placeholder="Ламинация"
                />
              </label>
              <label className="field-shell">
                <span>Дата</span>
                <input
                  value={form.date}
                  onChange={(e) => setForm((s) => ({ ...s, date: e.target.value }))}
                  placeholder="5 декабря 2024"
                />
              </label>
            </div>
            <label className="field-shell">
              <span>Заголовок</span>
              <input
                value={form.title}
                onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
                placeholder="Заголовок статьи"
                required
              />
            </label>
            <label className="field-shell">
              <span>Краткое описание</span>
              <textarea
                rows={3}
                value={form.excerpt}
                onChange={(e) => setForm((s) => ({ ...s, excerpt: e.target.value }))}
                placeholder="Краткое описание статьи..."
              />
            </label>
            <div className="flex items-center gap-3">
              <input
                id="published"
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((s) => ({ ...s, published: e.target.checked }))}
                className="h-4 w-4 accent-accent"
              />
              <label htmlFor="published" className="cursor-pointer text-sm text-white">
                Опубликовано
              </label>
            </div>
            <div className="flex gap-3">
              <button type="submit" className="primary-button" disabled={saving}>
                {saving ? 'Сохранение...' : 'Сохранить'}
              </button>
              <button type="button" onClick={closeForm} className="secondary-button">
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-muted">Загрузка...</div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-[1.5rem] p-12 text-center text-muted">
          Статей на {filterLocale.toUpperCase()} пока нет
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((post) => (
            <div key={post.id} className="glass-panel rounded-[1.5rem] p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {post.category && (
                      <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-xs text-accent">
                        {post.category}
                      </span>
                    )}
                    {post.date && <span className="text-xs text-muted">{post.date}</span>}
                    {!post.published && (
                      <span className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-2.5 py-0.5 text-xs text-yellow-400">
                        Скрыто
                      </span>
                    )}
                  </div>
                  <div className="mt-2 font-semibold text-white">{post.title}</div>
                  {post.excerpt && <p className="mt-1 line-clamp-2 text-sm text-muted">{post.excerpt}</p>}
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => openEdit(post)}
                    className="rounded-lg border border-white/10 p-2 text-muted transition-colors hover:text-white"
                  >
                    <PenLine className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="rounded-lg border border-white/10 p-2 text-muted transition-colors hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Admin App ─────────────────────────────────────────────────────────────────

type AdminView = 'inquiries' | 'blog'

export function AdminApp() {
  const [session, setSession] = useState<Session | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [view, setView] = useState<AdminView>('inquiries')

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setAuthLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ background: 'var(--page-bg)' }}>
        <div className="text-muted">...</div>
      </div>
    )
  }

  if (!session) return <LoginScreen />

  const navItems: { id: AdminView; label: string; icon: React.ReactNode }[] = [
    { id: 'inquiries', label: 'Заявки', icon: <Inbox className="h-4 w-4 shrink-0" /> },
    { id: 'blog', label: 'Блог', icon: <BookOpen className="h-4 w-4 shrink-0" /> },
  ]

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--page-bg)' }}>
      {/* Sidebar */}
      <aside className="flex w-56 shrink-0 flex-col border-r border-white/8 px-4 py-6">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="h-8 w-8 overflow-hidden rounded-lg border border-white/10">
            <img src="/logo-for-applications.png" alt="" className="h-full w-full object-contain" />
          </div>
          <div className="text-sm font-semibold leading-tight text-white">PB Admin</div>
        </div>

        <nav className="flex-1 grid gap-1 content-start">
          {navItems.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                view === id ? 'bg-accent/12 text-accent' : 'text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => supabase.auth.signOut()}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-muted transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Выйти
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-8">
        {view === 'inquiries' && <InquiriesTab />}
        {view === 'blog' && <BlogTab />}
      </main>
    </div>
  )
}
