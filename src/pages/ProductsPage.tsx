import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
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
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { duration: 0.5, delay: 0.04 * index, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/products/${index}`}
                className="product-card group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10"
              >
                <div className="relative h-44 overflow-hidden bg-white/4">
                  <img
                    src={productImages[index % productImages.length]}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="product-category-tag rounded-full px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="flex min-h-16 items-start justify-between gap-2 p-4">
                  <div className="line-clamp-2 text-sm font-medium leading-snug text-white">{item.name}</div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-accent opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
              </Link>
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
