import { useCallback, useEffect, useMemo, useState } from 'react'
import { Save, Upload } from 'lucide-react'
import { LocaleTabs } from '../components/LocaleTabs'
import { AdminField } from '../components/AdminField'
import { seedFromDictionaries } from '../lib/seedFromDictionaries'
import {
  CONTENT_SECTIONS,
  SECTION_LABELS,
  type ContentSection,
} from '../../lib/contentUtils'
import { getSupabase } from '../../lib/supabase'
import type { ContentRow } from '../../lib/supabase'
import type { Locale } from '../../types'

export function AdminContentPage() {
  const [locale, setLocale] = useState<Locale>('ru')
  const [section, setSection] = useState<ContentSection>('nav')
  const [rows, setRows] = useState<ContentRow[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [message, setMessage] = useState('')

  const load = useCallback(async () => {
    const supabase = getSupabase()
    if (!supabase) return
    setLoading(true)
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('locale', locale)
      .eq('section', section)
      .order('key')
    setLoading(false)
    if (!error) setRows((data ?? []) as ContentRow[])
  }, [locale, section])

  useEffect(() => {
    void load()
  }, [load])

  const sectionRows = useMemo(() => rows, [rows])

  const updateRow = (key: string, value: string) => {
    setRows((prev) => {
      const idx = prev.findIndex((r) => r.key === key)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx]!, value }
        return next
      }
      return [...prev, { locale, section, key, value }]
    })
  }

  const handleSave = async () => {
    const supabase = getSupabase()
    if (!supabase) return
    setSaving(true)
    setMessage('')
    const { error } = await supabase.from('content').upsert(
      sectionRows.map((r) => ({
        locale,
        section,
        key: r.key,
        value: r.value,
        updated_at: new Date().toISOString(),
      })),
      { onConflict: 'locale,section,key' },
    )
    setSaving(false)
    setMessage(error ? `Ошибка: ${error.message}` : 'Сохранено')
    if (!error) void load()
  }

  const handleSeed = async () => {
    if (!confirm('Импортировать все тексты из dictionaries.ts? Существующие записи будут перезаписаны.')) return
    setSeeding(true)
    const result = await seedFromDictionaries()
    setSeeding(false)
    setMessage(result.message)
    if (result.ok) void load()
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-[1.75rem] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Редактор текстов</h2>
            <p className="mt-1 text-sm text-muted">Секции и поля по выбранной локали</p>
          </div>
          <LocaleTabs locale={locale} onChange={setLocale} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CONTENT_SECTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSection(s)}
              className={
                s === section
                  ? 'primary-button !py-1.5 !px-3 text-xs'
                  : 'secondary-button !py-1.5 !px-3 text-xs'
              }
            >
              {SECTION_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel rounded-[1.75rem] p-6">
        <div className="flex flex-wrap gap-3 mb-6">
          <button type="button" className="primary-button text-sm" disabled={saving} onClick={() => void handleSave()}>
            <Save className="h-4 w-4" />
            {saving ? 'Сохранение…' : 'Сохранить секцию'}
          </button>
          <button type="button" className="secondary-button text-sm" disabled={seeding} onClick={() => void handleSeed()}>
            <Upload className="h-4 w-4" />
            {seeding ? 'Импорт…' : 'Импорт из dictionaries.ts'}
          </button>
        </div>

        {message ? <p className="mb-4 text-sm text-accent">{message}</p> : null}

        {loading ? (
          <p className="text-muted text-sm">Загрузка…</p>
        ) : sectionRows.length === 0 ? (
          <p className="text-muted text-sm">
            Нет полей для этой секции. Нажмите «Импорт из dictionaries.ts» для первичного заполнения.
          </p>
        ) : (
          <div className="grid gap-4 max-h-[60vh] overflow-y-auto pr-2">
            {sectionRows.map((row) => (
              <AdminField
                key={row.key}
                label={row.key}
                value={row.value}
                onChange={(v) => updateRow(row.key, v)}
                multiline={row.value.length > 80 || row.value.startsWith('[') || row.value.startsWith('{')}
                hint={
                  row.value.startsWith('[') || row.value.startsWith('{')
                    ? 'JSON-массив или объект'
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
