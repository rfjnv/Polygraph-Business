import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useContent } from '../hooks/useContent'
import { useBlogImages } from '../hooks/useBlogImages'
import { MotionSection } from '../components/MotionSection'

export function BlogPage() {
  const { locale } = useApp()
  const { content } = useContent(locale)
  const blogImages = useBlogImages(locale)
  const reduceMotion = useReducedMotion()
  const posts = content.blog.posts

  return (
    <>
      {/* PAGE HERO */}
      <MotionSection className="section-space">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            {content.blog.label}
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
            {content.blog.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {content.blog.description}
          </p>
        </div>
      </MotionSection>

      {/* BLOG POSTS */}
      <MotionSection className="section-space border-t border-white/8" delay={0.05}>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              className="glass-panel group overflow-hidden rounded-[1.75rem] hover-lift"
              initial={reduceMotion ? undefined : { opacity: 0, y: 22 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { duration: 0.6, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative h-52 overflow-hidden bg-white/4">
                <img
                  src={blogImages[index % blogImages.length]}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-accent">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
                <h2 className="mt-4 text-lg font-semibold leading-snug text-white">{post.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{post.excerpt}</p>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                >
                  {content.blog.readMore}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 glass-panel rounded-[2rem] p-8 text-center">
          <p className="text-muted">
            {locale === 'ru'
              ? 'Больше материалов скоро появится. Следите за обновлениями.'
              : locale === 'uz'
                ? "Ko'proq materiallar tez orada paydo bo'ladi. Yangilanishlarni kuzating."
                : 'More articles coming soon. Stay tuned for updates.'}
          </p>
        </div>
      </MotionSection>
    </>
  )
}
