import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { CountUp } from '../components/CountUp'
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Layers3,
  Mail,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useContent } from '../hooks/useContent'
import { useProductImages } from '../hooks/useProductImages'
import { MotionSection } from '../components/MotionSection'
import { SectionHeading } from '../components/SectionHeading'
import { ThemedImage } from '../components/ThemedImage'
import heroSceneDark from '../../photos/hero-dark.webp'
import heroSceneLight from '../../photos/hero-light.webp'
import warehouseDark from '../../photos/warehouse.webp'
import warehouseLight from '../../photos/warehouse-light.webp'

const serviceIcons = [Printer, Layers3, ShieldCheck, Truck, BadgeCheck, Printer, Layers3, ShieldCheck, Truck]

export function HomePage() {
  const { locale } = useApp()
  const { content } = useContent(locale)
  const productImages = useProductImages(locale)
  const reduceMotion = useReducedMotion()

  return (
    <>
      {/* HERO */}
      <MotionSection className="section-space grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-3xl">
          <motion.div
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-white/82"
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={reduceMotion ? undefined : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span className="break-words">{content.hero.badge}</span>
          </motion.div>

          <h1 className="mt-6 text-[2.9rem] font-semibold leading-[0.94] tracking-[-0.055em] text-white min-[360px]:text-5xl sm:text-6xl md:text-7xl">
            {content.hero.title.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 2 ? 'text-white/72' : ''}`}
                  initial={reduceMotion ? undefined : { y: '110%' }}
                  animate={reduceMotion ? undefined : { y: 0 }}
                  transition={reduceMotion ? undefined : { duration: 0.72, delay: 0.18 + 0.13 * i, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted">{content.hero.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="primary-button">
              {content.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/services" className="secondary-button">
              {content.hero.secondaryCta}
            </Link>
          </div>
        </div>

        <motion.div
          className="relative hidden lg:block"
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 22 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={reduceMotion ? undefined : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative rounded-[2rem] border border-white/10 bg-white/4">
            <ThemedImage
              darkSrc={heroSceneDark}
              lightSrc={heroSceneLight}
              alt="Premium lamination film roll"
              loading="eager"
              className="rounded-[2rem]"
              imageClassName="h-[540px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass-panel rounded-2xl px-5 py-4">
                <div className="text-xs uppercase tracking-[0.22em] text-accent">
                  {locale === 'ru' ? 'Ключевые категории' : locale === 'uz' ? 'Asosiy kategoriyalar' : 'Key categories'}
                </div>
                <div className="mt-3 space-y-2">
                  {content.hero.highlights.map(([title]) => (
                    <div key={title} className="flex items-center gap-2 text-sm text-white/84">
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {title}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </MotionSection>

      {/* ABOUT PREVIEW */}
      <MotionSection className="section-space border-t border-white/8" delay={0.05}>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            label={content.about.label}
            title={content.about.title}
            description={content.about.description}
          />
          <div className="space-y-6">
            <div className="glass-panel rounded-[2rem] p-6">
              <div className="text-xs uppercase tracking-[0.22em] text-accent">{content.about.values.title}</div>
              <div className="mt-4 flex flex-wrap gap-3">
                {content.about.values.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-white"
                  >
                    <BadgeCheck className="h-4 w-4 text-accent" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <Link to="/about" className="secondary-button inline-flex">
              {content.about.learnMore}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </MotionSection>

      {/* STATS */}
      <MotionSection className="section-space border-t border-white/8" delay={0.07}>
        <SectionHeading
          label={content.stats.label}
          title={content.stats.title}
          center
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.stats.metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              className="glass-panel rounded-[1.75rem] p-6 hover-lift"
              initial={reduceMotion ? undefined : { opacity: 0, y: 22 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { duration: 0.55, delay: 0.06 * index, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"><CountUp value={metric.value} /></div>
              <div className="mt-3 text-sm leading-6 text-muted">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      </MotionSection>

      {/* CLIENTS STRIP */}
      <MotionSection className="section-space border-t border-white/8" delay={0.075}>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-muted">
            {locale === 'ru' ? 'Нам доверяют' : locale === 'uz' ? 'Bizga ishonishadi' : 'Trusted by'}
          </div>
          <p className="mt-4 text-sm text-muted">
            {locale === 'ru'
              ? 'Работаем с типографиями, производствами упаковки и рекламными компаниями по всему Узбекистану'
              : locale === 'uz'
                ? "O'zbekiston bo'ylab matbaa, qadoqlash va reklama kompaniyalari bilan ishlaymiz"
                : 'Working with print shops, packaging manufacturers and advertising companies across Uzbekistan'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="group relative flex aspect-[2/1] items-center justify-center overflow-hidden rounded-2xl border border-white/8 bg-white/3 p-4"
              initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { scale: 1.07, borderColor: 'rgba(79,140,255,0.28)' }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : {
                opacity: { duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] },
                scale: { type: 'spring', stiffness: 320, damping: 22 },
                borderColor: { duration: 0.3 },
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 transition-all duration-500 group-hover:from-accent/4 group-hover:to-accent/0" />
              <img
                src="/logo-for-applications.png"
                alt="Client logo"
                loading="lazy"
                decoding="async"
                className="relative h-full w-full object-contain grayscale opacity-50 transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted/60 italic">
          {locale === 'ru'
            ? '✦ Здесь может быть ваша компания — свяжитесь с нами'
            : locale === 'uz'
              ? "✦ Bu yerda sizning kompaniyangiz bo'lishi mumkin — biz bilan bog'laning"
              : '✦ Your company could be here — get in touch with us'}
        </p>
      </MotionSection>

      {/* SERVICES PREVIEW */}
      <MotionSection className="section-space border-t border-white/8" delay={0.08}>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label={content.services.label}
            title={content.services.title}
            description={content.services.description}
          />
          <Link to="/services" className="secondary-button shrink-0 self-start sm:self-auto">
            {content.services.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.items.slice(0, 6).map((service, index) => {
            const Icon = serviceIcons[index]
            return (
              <motion.div
                key={service.name}
                className="glass-panel group rounded-[1.75rem] p-6 hover-lift"
                initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={reduceMotion ? undefined : { duration: 0.55, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{service.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{service.description}</p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent/80"
                >
                  {content.services.enquire}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </MotionSection>

      {/* PRODUCTS PREVIEW */}
      <MotionSection className="section-space border-t border-white/8" delay={0.09}>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label={content.products.label}
            title={content.products.title}
            description={content.products.description}
          />
          <Link to="/products" className="secondary-button shrink-0 self-start sm:self-auto">
            {content.products.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {content.products.items.slice(0, 8).map((item, index) => (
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
                <div className="relative h-40 overflow-hidden bg-white/4">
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
                <div className="flex min-h-[68px] items-start justify-between gap-2 p-3">
                  <div className="line-clamp-2 text-sm font-medium leading-snug text-white">{item.name}</div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-accent opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </MotionSection>

      {/* BLOG PREVIEW */}
      <MotionSection className="section-space border-t border-white/8" delay={0.1}>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label={content.blog.label}
            title={content.blog.title}
            description={content.blog.description}
          />
          <Link to="/blog" className="secondary-button shrink-0 self-start sm:self-auto">
            {content.blog.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {content.blog.posts.map((post, index) => (
            <motion.article
              key={post.title}
              className="glass-panel group overflow-hidden rounded-[1.75rem] hover-lift"
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { duration: 0.55, delay: 0.07 * index, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative h-44 overflow-hidden bg-white/4">
                <img
                  src={productImages[(index + 3) % productImages.length]}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-accent">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold leading-snug text-white">{post.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted line-clamp-2">{post.excerpt}</p>
                <Link
                  to="/blog"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                >
                  {content.blog.readMore}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </MotionSection>

      {/* CTA SECTION */}
      <MotionSection className="section-space border-t border-white/8" delay={0.11}>
        <div className="glass-panel overflow-hidden rounded-[2rem]">
          <div className="relative grid lg:grid-cols-[1fr_1.1fr]">
            <div className="relative hidden overflow-hidden lg:block">
              <ThemedImage
                darkSrc={warehouseDark}
                lightSrc={warehouseLight}
                alt="Warehouse"
                className="absolute inset-0"
                imageClassName="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60" />
            </div>

            <div className="px-7 py-10 sm:px-10 sm:py-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.22em] text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{content.ctaSection.label}</span>
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                {content.ctaSection.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                {content.ctaSection.description}
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="contact-chip">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <span>{content.ctaSection.phone}</span>
                </div>
                <div className="contact-chip">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span>{content.ctaSection.email}</span>
                </div>
              </div>
              <Link to="/contact" className="primary-button mt-6 inline-flex">
                {locale === 'ru' ? 'Оставить заявку' : locale === 'uz' ? "So'rov qoldirish" : 'Leave a request'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </MotionSection>
    </>
  )
}
