import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MessageCircle, Phone, Send, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useContent } from '../hooks/useContent'

const TELEGRAM_URL = 'https://t.me/John_3355'

export function SupportChatWidget() {
  const { locale } = useApp()
  const { content } = useContent(locale)
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)

  const labels = {
    title: locale === 'ru' ? 'Поддержка' : locale === 'uz' ? "Qo'llab-quvvatlash" : 'Support',
    subtitle:
      locale === 'ru'
        ? 'Ответим в Telegram, по телефону или email'
        : locale === 'uz'
          ? "Telegram, telefon yoki email orqali javob beramiz"
          : 'Reach us by Telegram, phone, or email',
    open: locale === 'ru' ? 'Открыть чат поддержки' : locale === 'uz' ? "Qo'llab-quvvatlash chatini ochish" : 'Open support chat',
    telegram: 'Telegram',
    phone: locale === 'ru' ? 'Позвонить' : locale === 'uz' ? "Qo'ng'iroq qilish" : 'Call',
    email: 'Email',
    close: locale === 'ru' ? 'Закрыть чат поддержки' : locale === 'uz' ? "Qo'llab-quvvatlash chatini yopish" : 'Close support chat',
  }

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (rootRef.current?.contains(target)) return
      setIsOpen(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={rootRef} className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[280px] rounded-2xl border border-white/12 bg-[#070b14]/92 p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-white">{labels.title}</div>
                <p className="mt-1 text-xs leading-5 text-muted">{labels.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-white/12 bg-white/6 p-1.5 text-muted transition-colors hover:text-white"
                aria-label={labels.close}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid gap-2.5 text-sm">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="support-chat-link"
              >
                <Send className="h-4 w-4 text-accent" />
                <span>{labels.telegram}</span>
              </a>
              <a href={`tel:${content.contact.phone.replace(/\s/g, '')}`} className="support-chat-link">
                <Phone className="h-4 w-4 text-accent" />
                <span>{labels.phone}</span>
              </a>
              <a href={`mailto:${content.contact.email}`} className="support-chat-link">
                <Mail className="h-4 w-4 text-accent" />
                <span>{labels.email}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={labels.open}
        aria-expanded={isOpen}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-white/16 bg-accent text-white shadow-[0_18px_45px_rgba(79,140,255,0.45)] transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  )
}
