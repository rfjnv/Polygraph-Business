import { Link } from 'react-router-dom'
import { ArrowRight, Database } from 'lucide-react'
import { isSupabaseConfigured } from '../../lib/supabase'

const links = [
  { to: '/admin/content', title: 'Редактор текстов', desc: 'Заголовки, описания, контакты на RU / UZ / EN' },
  { to: '/admin/products', title: 'Продукция', desc: 'Категории, названия и фото товаров' },
  { to: '/admin/services', title: 'Услуги', desc: '9 позиций каталога с описаниями' },
  { to: '/admin/blog', title: 'Блог', desc: 'Статьи: создание, редактирование, удаление' },
  { to: '/admin/inquiries', title: 'Заявки', desc: 'Входящие обращения с формы контактов' },
]

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-[1.75rem] p-6">
        <h2 className="text-lg font-semibold text-white">Добро пожаловать</h2>
        <p className="mt-2 text-sm text-muted leading-7">
          Изменения сохраняются в Supabase и отображаются на публичном сайте. Если база пуста, сайт
          продолжит показывать контент из <code className="text-accent">dictionaries.ts</code>.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 text-sm">
          <Database className="h-4 w-4 text-accent" />
          <span className={isSupabaseConfigured ? 'text-accent' : 'text-red-400'}>
            Supabase: {isSupabaseConfigured ? 'подключён' : 'не настроен'}
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {links.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="glass-panel rounded-[1.5rem] p-5 hover-lift group"
          >
            <h3 className="font-semibold text-white group-hover:text-accent transition-colors">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-muted">{item.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm text-accent">
              Открыть <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
