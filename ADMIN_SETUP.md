# Admin-панель Polygraph Business

## 1. Supabase

1. Создайте проект на [supabase.com](https://supabase.com) (бесплатный tier).
2. В **SQL Editor** выполните скрипт `supabase/schema.sql`.
3. **Authentication → Users** — создайте пользователя (email + пароль) для входа в `/admin`.
4. **Storage** — убедитесь, что есть публичный bucket `images` (создаётся скриптом).
5. **Project Settings → API** — скопируйте URL и `anon` key.

## 2. Переменные окружения

Скопируйте `.env.example` в `.env.local`:

```bash
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_TELEGRAM_BOT_TOKEN=...
VITE_TELEGRAM_CHAT_ID=...
```

На Render добавьте те же переменные в настройках Static Site.

## 3. Первичный импорт контента

1. Запустите сайт: `npm run dev`
2. Откройте `/admin`, войдите под пользователем Supabase Auth.
3. **Тексты** → кнопка **«Импорт из dictionaries.ts»** — загрузит все тексты, услуги, продукты и блог для RU / UZ / EN.

Пока база пуста, публичный сайт автоматически использует `src/data/dictionaries.ts`.

## 4. Маршруты админки

| URL | Раздел |
|-----|--------|
| `/admin` | Обзор |
| `/admin/content` | Тексты по секциям и локалям |
| `/admin/products` | Продукция + фото |
| `/admin/services` | Услуги |
| `/admin/blog` | Статьи |
| `/admin/inquiries` | Заявки с формы |

## 5. Заявки

Форма на `/contact` сохраняет запись в таблицу `inquiries` и по-прежнему отправляет сообщение в Telegram (если заданы `VITE_TELEGRAM_*`).
