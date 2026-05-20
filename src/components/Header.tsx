import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { useApp, supportedLocales, localeNames } from '../context/AppContext'
import { dictionaries } from '../data/dictionaries'

export function Header() {
  const { locale, setLocale, theme, setTheme } = useApp()
  const content = dictionaries[locale]
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const headerSubtitle =
    locale === 'ru'
      ? 'Материалы, ламинация, фольга, краски и расходные материалы'
      : locale === 'uz'
        ? "Materiallar, laminatsiya, folga, bo'yoqlar va sarf mahsulotlari"
        : 'Materials, lamination, foils, inks, and consumables'

  const navItems = [
    { label: content.nav.home, to: '/' },
    { label: content.nav.about, to: '/about' },
    { label: content.nav.services, to: '/services' },
    { label: content.nav.products, to: '/products' },
    { label: content.nav.blog, to: '/blog' },
    { label: content.nav.contact, to: '/contact' },
  ]

  return (
    <header className="pt-5 sm:pt-6">
      <motion.div
        className="glass-panel flex flex-wrap items-start justify-between gap-3 rounded-[1.75rem] px-4 py-3 sm:items-center sm:gap-4 sm:px-5"
        initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={reduceMotion ? undefined : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" className="min-w-0 flex-1 sm:flex-none flex items-center gap-3">
          <div className="logo-badge">
            <img
              src="/logo-for-applications.png"
              alt="Polygraph Business logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.18em] text-white">POLYGRAPH BUSINESS</div>
            <div className="text-xs text-muted hidden sm:block">{headerSubtitle}</div>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-5 text-[0.88rem] text-muted lg:flex xl:gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap transition-colors hover:text-white ${isActive ? 'text-white font-medium' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-controls ml-auto">
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <motion.span
              key={theme}
              initial={{ opacity: 0, rotate: -70, scale: 0.74 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="theme-toggle-icon"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-accent" />
              ) : (
                <Moon className="h-4 w-4 text-accent" />
              )}
            </motion.span>
          </button>

          <div className="language-dropdown" data-language-menu>
            <button
              type="button"
              className="language-switch"
              aria-haspopup="menu"
              aria-expanded={isLangOpen}
              onClick={() => setIsLangOpen((v) => !v)}
            >
              <Globe className="h-4 w-4 text-accent" />
              <span className="language-current">{localeNames[locale]}</span>
              <ChevronDown
                className={`h-4 w-4 text-muted transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isLangOpen && (
              <div className="language-menu" role="menu">
                {supportedLocales.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="menuitem"
                    onClick={() => { setLocale(item); setIsLangOpen(false) }}
                    className={item === locale ? 'language-menu-item language-menu-item-active' : 'language-menu-item'}
                  >
                    {localeNames[item]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/contact" className="header-cta hidden sm:inline-flex">
            {content.nav.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="lg:hidden">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4 text-accent" />
              ) : (
                <Menu className="h-4 w-4 text-accent" />
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {isMobileMenuOpen && (
        <motion.div
          className="glass-panel mt-2 rounded-[1.5rem] p-4"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className="grid gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm transition-colors hover:bg-white/6 hover:text-white ${
                    isActive ? 'bg-white/8 text-white font-medium' : 'text-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="header-cta mt-2 justify-center"
            >
              {content.nav.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </motion.div>
      )}
    </header>
  )
}
