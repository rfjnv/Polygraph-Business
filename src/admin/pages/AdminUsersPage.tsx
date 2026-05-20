import { useEffect, useState, type FormEvent } from 'react'
import type { User } from '@supabase/supabase-js'
import { PenLine, Plus, Trash2, X } from 'lucide-react'
import { getAdminClient, isAdminClientConfigured } from '../lib/adminClient'
import { useAdminCtx } from '../AdminContext'
import type { AdminRole } from '../AdminContext'

type FormState = {
  email: string
  password: string
  role: AdminRole
}

const EMPTY_FORM: FormState = { email: '', password: '', role: 'admin' }

function roleBadge(role: AdminRole | undefined) {
  if (role === 'superadmin') {
    return (
      <span className="text-xs px-2 py-0.5 rounded-full border border-accent/30 bg-accent/10 text-accent font-medium">
        Суперадмин
      </span>
    )
  }
  return (
    <span className="text-xs px-2 py-0.5 rounded-full border border-white/12 bg-white/6 text-muted font-medium">
      Админ
    </span>
  )
}

export function AdminUsersPage() {
  const { session } = useAdminCtx()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const fetchUsers = async () => {
    const client = getAdminClient()
    if (!client) return
    const { data } = await client.auth.admin.listUsers()
    if (data) setUsers(data.users)
    setLoading(false)
  }

  useEffect(() => { void fetchUsers() }, [])

  const openCreate = () => {
    setForm(EMPTY_FORM)
    setEditingUser(null)
    setError('')
    setShowForm(true)
  }

  const openEdit = (user: User) => {
    const role = (user.user_metadata?.role as AdminRole | undefined) ?? 'admin'
    setForm({ email: user.email ?? '', password: '', role })
    setEditingUser(user)
    setError('')
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingUser(null)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    const client = getAdminClient()
    if (!client) return
    setSaving(true)
    setError('')

    try {
      if (editingUser) {
        // Only update role (don't touch password if empty)
        const updates: Record<string, unknown> = { user_metadata: { role: form.role } }
        if (form.password) updates.password = form.password
        const { error: err } = await client.auth.admin.updateUserById(editingUser.id, updates)
        if (err) throw err
      } else {
        const { error: err } = await client.auth.admin.createUser({
          email: form.email,
          password: form.password,
          user_metadata: { role: form.role },
          email_confirm: true,
        })
        if (err) throw err
      }
      await fetchUsers()
      closeForm()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Ошибка сохранения')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (user: User) => {
    if (user.id === session.user.id) {
      alert('Нельзя удалить самого себя.')
      return
    }
    if (!confirm(`Удалить пользователя ${user.email}?`)) return
    const client = getAdminClient()
    if (!client) return
    await client.auth.admin.deleteUser(user.id)
    setUsers((prev) => prev.filter((u) => u.id !== user.id))
  }

  if (!isAdminClientConfigured) {
    return (
      <div className="glass-panel rounded-[1.75rem] p-8">
        <h2 className="text-xl font-semibold text-white">Пользователи</h2>
        <p className="mt-4 text-sm text-muted leading-7">
          Для управления пользователями добавьте переменную окружения{' '}
          <code className="text-accent">VITE_SUPABASE_SERVICE_KEY</code> (service_role key из
          Supabase → Settings → API) в файл <code className="text-accent">.env.local</code> и
          на Render.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-white">
          Пользователи {!loading && `(${users.length})`}
        </h2>
        <button onClick={openCreate} className="primary-button">
          <Plus className="h-4 w-4" />
          Добавить
        </button>
      </div>

      {/* Create / Edit form */}
      {showForm && (
        <div className="glass-panel rounded-[1.5rem] p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-white">
              {editingUser ? `Редактировать: ${editingUser.email}` : 'Новый пользователь'}
            </h3>
            <button onClick={closeForm} className="text-muted hover:text-white transition-colors">
              <X className="h-5 w-5" />
            </button>
          </div>
          <form onSubmit={handleSave} className="grid gap-4">
            {!editingUser && (
              <label className="field-shell">
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                  placeholder="admin@example.com"
                  required
                />
              </label>
            )}
            <label className="field-shell">
              <span>{editingUser ? 'Новый пароль (оставьте пустым чтобы не менять)' : 'Пароль'}</span>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
                placeholder="••••••••"
                required={!editingUser}
                minLength={6}
              />
            </label>
            <label className="field-shell">
              <span>Роль</span>
              <select
                value={form.role}
                onChange={(e) => setForm((s) => ({ ...s, role: e.target.value as AdminRole }))}
              >
                <option value="admin">Админ — управление контентом</option>
                <option value="superadmin">Суперадмин — полный доступ + пользователи</option>
              </select>
            </label>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <div className="flex gap-3">
              <button type="submit" className="primary-button" disabled={saving}>
                {saving ? 'Сохранение…' : 'Сохранить'}
              </button>
              <button type="button" onClick={closeForm} className="secondary-button">
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Users list */}
      {loading ? (
        <div className="py-12 text-center text-muted">Загрузка…</div>
      ) : (
        <div className="grid gap-3">
          {users.map((user) => {
            const role = user.user_metadata?.role as AdminRole | undefined
            const isMe = user.id === session.user.id
            return (
              <div key={user.id} className="glass-panel rounded-[1.25rem] p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-white truncate">{user.email}</span>
                      {isMe && (
                        <span className="text-xs text-muted">(вы)</span>
                      )}
                      {roleBadge(role)}
                      {!role && (
                        <span className="text-xs text-yellow-400 border border-yellow-500/20 bg-yellow-500/10 px-2 py-0.5 rounded-full">
                          Нет роли
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted mt-0.5">
                      {new Date(user.created_at).toLocaleDateString('ru-RU')}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => openEdit(user)}
                    className="rounded-lg border border-white/10 p-2 text-muted hover:text-white transition-colors"
                    title="Изменить роль / пароль"
                  >
                    <PenLine className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(user)}
                    disabled={isMe}
                    className="rounded-lg border border-white/10 p-2 text-muted hover:text-red-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    title={isMe ? 'Нельзя удалить себя' : 'Удалить'}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
