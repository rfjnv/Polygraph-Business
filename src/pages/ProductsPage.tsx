import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useContent } from '../hooks/useContent'
import { useProductImages } from '../hooks/useProductImages'
import { MotionSection } from '../components/MotionSection'
export function ProductsPage() {
  const { locale } = useApp()
  const { content } = useContent(locale)
  const productImages = useProductImages(locale)
  const reduceMotion = useReducedMotion()

  return (
    <>
      {/* PAGE HERO */}
      <MotionSection className="section-space">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            {content.products.label}
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
            {content.products.title}
          </h1>
          <p className="mt-6 text-base leading-7 text-muted sm:text-lg max-w-2xl">
            {content.products.description}
          </p>
        </div>
      </MotionSection>

      {/* PRODUCTS GRID */}
      <MotionSection className="section-space border-t border-white/8" delay={0.05}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {content.products.items.map((item, index) => (
            <motion.div
              key={item.name}
              className="group overflow-hidden rounded-[1.5rem] border border-white/10 hover-lift"
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { duration: 0.5, delay: 0.04 * index, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative h-44 overflow-hidden bg-white/4">
                <img
                  src={productImages[index % productImages.length]}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
              <div className="p-4">
                <div className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-accent">{item.category}</div>
                <div className="mt-1 text-sm font-medium text-white">{item.name}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 glass-panel rounded-[2rem] p-8 text-center">
          <p className="text-muted">
            {locale === 'ru'
              ? 'Полный актуальный прайс-лист и информация о наличии — по запросу. Свяжитесь с нами для получения подробной информации.'
              : locale === 'uz'
                ? "To'liq dolzarb narxlar ro'yxati va mavjudlik haqida ma'lumot — so'rov asosida. Batafsil ma'lumot uchun biz bilan bog'laning."
                : 'Full up-to-date price list and availability information — available on request. Contact us for detailed information.'}
          </p>
        </div>
      </MotionSection>
    </>
  )
}
