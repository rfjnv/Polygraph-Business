import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import { useContent } from './hooks/useContent'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { SupportChatWidget } from './components/SupportChatWidget'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'
import { ProductsPage } from './pages/ProductsPage'
import { BlogPage } from './pages/BlogPage'
import { ContactPage } from './pages/ContactPage'
import { AdminApp } from './admin/AdminApp'
import { ProductDetailPage } from './pages/ProductDetailPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function MetaUpdater() {
  const { locale } = useApp()
  const { content } = useContent(locale)
  useEffect(() => {
    document.title = content.meta.title
    const tag = document.querySelector('meta[name="description"]')
    if (tag) tag.setAttribute('content', content.meta.description)
  }, [locale, content.meta.title, content.meta.description])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
        transition={reduceMotion ? undefined : { duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:index" element={<ProductDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function PublicLayout() {
  const reduceMotion = useReducedMotion()
  const [isCursorGlowVisible, setIsCursorGlowVisible] = useState(false)
  const cursorX = useMotionValue(-320)
  const cursorY = useMotionValue(-320)
  const smoothCursorX = useSpring(cursorX, { stiffness: 140, damping: 24, mass: 0.45 })
  const smoothCursorY = useSpring(cursorY, { stiffness: 140, damping: 24, mass: 0.45 })

  useEffect(() => {
    if (reduceMotion || typeof window === 'undefined') { setIsCursorGlowVisible(false); return }
    const finePointerQuery = window.matchMedia('(pointer: fine)')
    if (!finePointerQuery.matches) { setIsCursorGlowVisible(false); return }
    const glowSize = 320
    const handlePointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX - glowSize / 2)
      cursorY.set(event.clientY - glowSize / 2)
      setIsCursorGlowVisible(true)
    }
    const handlePointerLeave = () => setIsCursorGlowVisible(false)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('blur', handlePointerLeave)
    }
  }, [cursorX, cursorY, reduceMotion])

  return (
    <div className="relative overflow-hidden">
      <ScrollToTop />
      <MetaUpdater />

      <motion.div
        className="cursor-glow"
        style={{ x: smoothCursorX, y: smoothCursorY }}
        initial={false}
        animate={{ opacity: isCursorGlowVisible ? 1 : 0, scale: isCursorGlowVisible ? 1 : 0.86 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="hero-orb left-[-12rem] top-[-10rem] h-[22rem] w-[22rem] bg-accent/25"
        animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 1.2, 0] }}
        transition={reduceMotion ? undefined : { duration: 9, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      />
      <motion.div
        className="hero-orb bottom-[12rem] right-[-10rem] h-[18rem] w-[18rem] bg-[#ff7a18]/16"
        animate={reduceMotion ? undefined : { y: [0, 18, 0], x: [0, -12, 0] }}
        transition={reduceMotion ? undefined : { duration: 11, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      />

      <div className="container-shell relative z-10">
        <Header />
        <main className="pb-10">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
      <SupportChatWidget />
    </div>
  )
}

function AppRouter() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="*" element={<PublicLayout />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AppProvider>
  )
}
