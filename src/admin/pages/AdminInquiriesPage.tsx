import { useCallback, useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { getSupabase, type InquiryRow } from '../../lib/supabase'

export function AdminInquiriesPage() {
  const [rows, setRows] = useState<InquiryRow[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    const supabase = getSupabase()
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200)
    setRows((data ?? []) as InquiryRow[])
    setLoading(false)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('ru-RU', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-[1.75rem] p-6 flex flex-wrap justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Заявки с формы</h2>
          <p className="text-sm text-muted mt-1">Только просмотр. Новые заявки появляются после отправки на /contact</p>
        </div>
        <button type="button" className="secondary-button text-sm" onClick={() => void load()}>
          <RefreshCw className="h-4 w-4" /> Обновить
        </button>
      </div>

      <div className="glass-panel rounded-[1.75rem] overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-muted">Загрузка…</p>
        ) : rows.length === 0 ? (
          <p className="p-6 text-sm text-muted">Заявок пока нет</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-white/10 text-muted uppercase text-xs tracking-wider">
                  <th className="p-4 font-medium">Дата</th>
                  <th className="p-4 font-medium">Имя</th>
                  <th className="p-4 font-medium">Контакт</th>
                  <th className="p-4 font-medium">Категория</th>
                  <th className="p-4 font-medium">Детали</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-white/6 hover:bg-white/3">
                    <td className="p-4 whitespace-nowrap text-muted">{formatDate(row.created_at)}</td>
                    <td className="p-4 text-white">
                      <div>{row.name}</div>
                      {row.company ? <div className="text-muted text-xs mt-0.5">{row.company}</div> : null}
                    </td>
                    <td className="p-4 text-muted">
                      {row.phone && <div>{row.phone}</div>}
                      {row.email && <div className="break-all">{row.email}</div>}
                    </td>
                    <td className="p-4">
                      <span className="text-accent">{row.request_type}</span>
                      {row.quantity ? <div className="text-muted text-xs mt-1">{row.quantity}</div> : null}
                    </td>
                    <td className="p-4 text-muted max-w-xs">{row.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
