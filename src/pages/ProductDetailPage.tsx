import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { useContent } from '../hooks/useContent'
import { useProductImages } from '../hooks/useProductImages'
import { productDetails } from '../data/productSpecs'
import { MotionSection } from '../components/MotionSection'

export function ProductDetailPage() {
  const { index } = useParams<{ index: string }>()
  const { locale } = useApp()
  const { content } = useContent(locale)
  const productImages = useProductImages(locale)
  const reduceMotion = useReducedMotion()

  const productIndex = parseInt(index ?? '0', 10)
  const product = content.products.items[productIndex]
  const detail = productDetails[productIndex]

  if (!product || !detail || isNaN(productIndex)) {
    return <Navigate to="/products" replace />
  }

  const image = productImages[productIndex % productImages.length]

  const labels = {
    breadcrumb: locale === 'ru' ? 'Продукция' : locale === 'uz' ? 'Mahsulotlar' : 'Products',
    features: locale === 'ru' ? 'Особенности' : locale === 'uz' ? 'Xususiyatlar' : 'Features',
    requestPrice: locale === 'ru' ? 'Запросить цену' : locale === 'uz' ? "Narx so'rash" : 'Request price',
    allProducts: locale === 'ru' ? 'Все продукты' : locale === 'uz' ? 'Barcha mahsulotlar' : 'All products',
    specs: locale === 'ru' ? 'Характеристики' : locale === 'uz' ? 'Xususiyatlar' : 'Specifications',
    alsoInterested: locale === 'ru' ? 'Похожие позиции' : locale === 'uz' ? "O'xshash mahsulotlar" : 'Related products',
  }

  // Nearby products (prev/next + same category)
  const related = content.products.items
    .map((p, i) => ({ ...p, i }))
    .filter((p) => p.i !== productIndex && p.category === product.category)
    .slice(0, 3)

  return (
    <>
      <MotionSection className="section-space">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-muted">
          <Link to="/products" className="flex items-center gap-1 transition-colors hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" />
            {labels.breadcrumb}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-40" />
          <span className="truncate text-white/60">{product.name}</span>
        </div>

        {/* Hero: image + info */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Image */}
          <motion.div
            className="overflow-hidden rounded-[2rem] border border-white/10"
            initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={image}
              alt={product.name}
              loading="eager"
              decoding="async"
              className="h-72 w-full object-cover sm:h-96 lg:h-[460px]"
            />
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Category badge */}
            <div className="content-tag inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.18em]">
              {product.category}
            </div>

            {/* Title */}
            <h1 className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.04em] text-white sm:text-3xl">
              {product.name}
            </h1>

            {/* Specs table */}
            <div className="mt-8">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                {labels.specs}
              </div>
              <div className="divide-y divide-white/8 rounded-[1.5rem] border border-white/8 bg-white/3 overflow-hidden">
                {detail.specs.map((spec) => (
                  <div
                    key={spec.label[locale]}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <span className="text-sm text-muted">{spec.label[locale]}</span>
                    <span className="text-sm font-medium text-white text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="mt-7">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                {labels.features}
              </div>
              <ul className="space-y-2.5">
                {detail.features[locale].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-white/84">
                    <div className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="primary-button"
              >
                {labels.requestPrice}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products" className="secondary-button">
                {labels.allProducts}
              </Link>
            </div>
          </motion.div>
        </div>
      </MotionSection>

      {/* Related products */}
      {related.length > 0 && (
        <MotionSection className="section-space border-t border-white/8" delay={0.1}>
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted mb-6">
            {labels.alsoInterested}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(({ i, name, category }) => (
              <Link
                key={i}
                to={`/products/${i}`}
                className="group overflow-hidden rounded-[1.5rem] border border-white/10 hover-lift"
              >
                <div className="relative h-40 overflow-hidden bg-white/4">
                  <img
                    src={productImages[i % productImages.length]}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <div className="content-tag inline-flex rounded-full px-2.5 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em]">
                    {category}
                  </div>
                  <div className="mt-1 text-sm font-medium text-white">{name}</div>
                </div>
              </Link>
            ))}
          </div>
        </MotionSection>
      )}
    </>
  )
}
