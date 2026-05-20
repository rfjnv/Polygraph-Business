import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Layers3, Package, Palette, Printer, ShieldCheck, Sparkles, Truck, Wrench } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { dictionaries } from '../data/dictionaries'
import { MotionSection } from '../components/MotionSection'
import { SectionHeading } from '../components/SectionHeading'
import type { LucideIcon } from 'lucide-react'

const serviceIcons: LucideIcon[] = [
  Printer,
  Layers3,
  Package,
  ShieldCheck,
  Sparkles,
  Palette,
  Truck,
  BadgeCheck,
  Wrench,
]

export function ServicesPage() {
  const { locale } = useApp()
  const content = dictionaries[locale]
  const reduceMotion = useReducedMotion()

  return (
    <>
      {/* PAGE HERO */}
      <MotionSection className="section-space">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            {content.services.label}
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
            {content.services.title}
          </h1>
          <p className="mt-6 text-base leading-7 text-muted sm:text-lg max-w-2xl">
            {content.services.description}
          </p>
        </div>
      </MotionSection>

      {/* SERVICES GRID — all 9 */}
      <MotionSection className="section-space border-t border-white/8" delay={0.05}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.items.map((service, index) => {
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
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{service.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{service.description}</p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent/80"
                >
                  {content.services.enquire}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </MotionSection>

      {/* CTA STRIP */}
      <MotionSection className="section-space border-t border-white/8" delay={0.1}>
        <div className="glass-panel rounded-[2rem] px-7 py-10 sm:px-10">
          <SectionHeading
            label={content.ctaSection.label}
            title={content.ctaSection.title}
            description={content.ctaSection.description}
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="primary-button">
              {locale === 'ru' ? 'Оставить заявку' : locale === 'uz' ? "So'rov qoldirish" : 'Leave a request'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </MotionSection>
    </>
  )
}
