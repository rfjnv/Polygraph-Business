import { useCallback, useEffect, useState } from 'react'
import { Plus, Save, Trash2 } from 'lucide-react'
import { LocaleTabs } from '../components/LocaleTabs'
import { AdminField } from '../components/AdminField'
import { getSupabase, type ServiceRow } from '../../lib/supabase'
import type { Locale } from '../../types'

type EditableService = ServiceRow | {
  id: string
  locale: string
  name: string
  description: string
  sort_order: number
  _isNew?: boolean
}

export function AdminServicesPage() {
  const [locale, setLocale] = useState<Locale>('ru')
  const [items, setItems] = useState<EditableService[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const load = useCallback(async () => {
    const supabase = getSupabase()
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase
      .from('services')
      .select('*')
      .eq('locale', locale)
      .order('sort_order')
    setItems((data ?? []) as ServiceRow[])
    setLoading(false)
  }, [locale])

  useEffect(() => {
    void load()
  }, [load])

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}`,
        locale,
        name: '',
        description: '',
        sort_order: prev.length,
        _isNew: true,
      },
    ])
  }

  const updateItem = (id: string, patch: Partial<EditableService>) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  const removeItem = async (item: EditableService) => {
    if (!confirm('Удалить услугу?')) return
    const supabase = getSupabase()
    if (supabase && !('_isNew' in item && item._isNew)) {
      await supabase.from('services').delete().eq('id', item.id)
    }
    setItems((prev) => prev.filter((p) => p.id !== item.id))
  }

  const saveAll = async () => {
    const supabase = getSupabase()
    if (!supabase) return
    for (let i = 0; i < items.length; i++) {
      const item = items[i]!
      const payload = {
        locale,
        name: item.name,
        description: item.description,
        sort_order: i,
        updated_at: new Date().toISOString(),
      }
      if ('_isNew' in item && item._isNew) {
        const { data, error } = await supabase.from('services').insert(payload).select().single()
        if (error) {
          setMessage(error.message)
          return
        }
        item.id = (data as ServiceRow).id
        delete (item as { _isNew?: boolean })._isNew
      } else {
        const { error } = await supabase.from('services').update(payload).eq('id', item.id)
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
        <h2 className="text-lg font-semibold text-white">Услуги / каталог</h2>
        <LocaleTabs locale={locale} onChange={setLocale} />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="secondary-button text-sm" onClick={addItem}>
          <Plus className="h-4 w-4" /> Добавить
        </button>
        <button type="button" className="primary-button text-sm" onClick={() => void saveAll()}>
          <Save className="h-4 w-4" /> Сохранить
        </button>
      </div>
      {message ? <p className="text-sm text-accent">{message}</p> : null}

      {loading ? (
        <p className="text-muted text-sm">Загрузка…</p>
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <div key={item.id} className="glass-panel rounded-[1.5rem] p-5 grid gap-3">
              <div className="flex justify-end">
                <button
                  type="button"
                  className="secondary-button text-sm text-red-400"
                  onClick={() => void removeItem(item)}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <AdminField label="Название" value={item.name} onChange={(v) => updateItem(item.id, { name: v })} />
              <AdminField
                label="Описание"
                value={item.description}
                onChange={(v) => updateItem(item.id, { description: v })}
                multiline
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
