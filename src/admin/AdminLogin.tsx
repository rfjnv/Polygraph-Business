import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Lock, Sparkles } from 'lucide-react'
import { getSupabase, isSupabaseConfigured } from '../lib/supabase'

type AdminLoginProps = {
  onSuccess: () => void
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')

    const supabase = getSupabase()
    if (!supabase) {
      setError('Supabase не настроен. Добавьте VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY.')
      return
    }

    setLoading(true)
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)

    if (authError) {
      setError('Неверный логин или пароль')
      return
    }
    onSuccess()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="glass-panel w-full max-w-md rounded-[2rem] p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.22em] text-accent">
          <Sparkles className="h-3.5 w-3.5" />
          Admin
        </div>
        <h1 className="mt-5 text-2xl font-semibold text-white">Вход в панель</h1>
        <p className="mt-2 text-sm text-muted">Polygraph Business — управление контентом сайта</p>

        {!isSupabaseConfigured ? (
          <p className="mt-6 text-sm text-red-400">
            Переменные окружения Supabase не заданы. Сайт работает с локальными словарями.
          </p>
        ) : (
          <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
            <label className="field-shell">
              <span>Email</span>
              <input
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="field-shell">
              <span>Пароль</span>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            {error ? <p className="text-sm text-red-400">{error}</p> : null}
            <button type="submit" className="primary-button w-full justify-center" disabled={loading}>
              <Lock className="h-4 w-4" />
              {loading ? 'Вход…' : 'Войти'}
            </button>
          </form>
        )}

        <Link to="/" className="mt-6 inline-block text-sm text-accent hover:underline">
          ← На сайт
        </Link>
      </div>
    </div>
  )
}
