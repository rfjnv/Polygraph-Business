import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useContent } from '../hooks/useContent'
import { MotionSection } from '../components/MotionSection'
import { SectionHeading } from '../components/SectionHeading'
import { CountUp } from '../components/CountUp'
import { ThemedImage } from '../components/ThemedImage'
import warehouseDark from '../../photos/warehouse.webp'
import warehouseLight from '../../photos/warehouse-light.webp'
import paperRollDark from '../../photos/new-dark-1.webp'
import paperRollLight from '../../photos/new-light-1.webp'

export function AboutPage() {
  const { locale } = useApp()
  const { content } = useContent(locale)
  const reduceMotion = useReducedMotion()

  return (
    <>
      {/* PAGE HERO */}
      <MotionSection className="section-space">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-accent">
            <BadgeCheck className="h-3.5 w-3.5" />
            {content.about.label}
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
            {content.about.title}
          </h1>
          <p className="mt-6 text-base leading-7 text-muted sm:text-lg max-w-2xl">
            {content.about.description}
          </p>
        </div>

        <div className="mt-10 rounded-[2rem]">
          <ThemedImage
            darkSrc={paperRollDark}
            lightSrc={paperRollLight}
            alt="Materials in production"
            className="rounded-[2rem]"
            imageClassName="h-72 w-full object-cover sm:h-96"
          />
        </div>
      </MotionSection>

      {/* STATS */}
      <MotionSection className="section-space border-t border-white/8" delay={0.05}>
        <SectionHeading
          label={content.stats.label}
          title={content.stats.title}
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

      {/* TRUST POINTS + WAREHOUSE */}
      <MotionSection className="section-space border-t border-white/8" delay={0.07}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <SectionHeading
            label={content.trust.label}
            title={content.trust.title}
            description={content.trust.description}
          />

          <div className="supply-chain-panel">
            <div className="supply-chain-visual">
              <ThemedImage
                darkSrc={warehouseDark}
                lightSrc={warehouseLight}
                alt="Warehouse"
                className="absolute inset-0"
                imageClassName="supply-chain-photo"
              />
              <div className="supply-chain-photo-overlay" />
            </div>
            <div className="supply-chain-copy">
              <div className="text-xs uppercase tracking-[0.24em] text-accent">{content.trust.processLabel}</div>
              <h3>
                {locale === 'ru'
                  ? 'Понятный процесс для отделов снабжения'
                  : locale === 'uz'
                    ? "Ta'minot bo'limlari uchun tushunarli jarayon"
                    : 'A clear process for procurement teams'}
              </h3>
              <div className="procurement-steps">
                {content.trust.processSteps.map((step, index) => (
                  <div key={step} className="procurement-step">
                    <span>{index + 1}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* TRUST POINTS & WHO WE WORK WITH */}
      <MotionSection className="section-space border-t border-white/8" delay={0.09}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-7">
            <div className="text-sm uppercase tracking-[0.22em] text-muted">
              {locale === 'ru' ? 'Что важно знать' : locale === 'uz' ? 'Nimani bilish muhim' : 'What to know'}
            </div>
            <div className="mt-5 space-y-4">
              {content.trust.points.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full border border-accent/20 bg-accent/12 p-1">
                    <Check className="h-3.5 w-3.5 text-accent" />
                  </div>
                  <p className="text-sm leading-7 text-white/86">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 sm:p-7">
            <div className="text-sm uppercase tracking-[0.22em] text-muted">{content.trust.fitForLabel}</div>
            <div className="mt-5 flex flex-wrap gap-3">
              {content.trust.fitFor.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/84"
                >
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-muted">{content.trust.fitForNote}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {content.trust.partnerGroups.map((group) => (
            <div key={group.title} className="glass-panel rounded-[2rem] p-6 sm:p-7">
              <div className="text-sm uppercase tracking-[0.22em] text-muted">{group.title}</div>
              <div className="mt-5 grid gap-3">
                {group.items.map((item) => (
                  <div key={item} className="partner-pill">
                    <BadgeCheck className="h-4 w-4 text-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </MotionSection>

      {/* VALUES */}
      <MotionSection className="section-space border-t border-white/8" delay={0.1}>
        <SectionHeading
          label={content.about.values.title}
          title={
            locale === 'ru'
              ? 'Принципы нашей работы'
              : locale === 'uz'
                ? 'Ish tamoyillarimiz'
                : 'Our working principles'
          }
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.about.values.items.map((value, index) => (
            <motion.div
              key={value}
              className="glass-panel rounded-[1.75rem] p-6 hover-lift"
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { duration: 0.55, delay: 0.07 * index, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                <BadgeCheck className="h-5 w-5 text-accent" />
              </div>
              <div className="mt-4 text-lg font-semibold text-white">{value}</div>
              <div className="mt-2 text-sm leading-6 text-muted">
                {locale === 'ru'
                  ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
                  : locale === 'uz'
                    ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
                    : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
              </div>
            </motion.div>
          ))}
        </div>
      </MotionSection>
    </>
  )
}
