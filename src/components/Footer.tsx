import { Link } from 'react-router-dom'
import { Check, Send } from 'lucide-react'

const TELEGRAM_URL = 'https://t.me/John_3355'
import { useApp } from '../context/AppContext'
import { dictionaries } from '../data/dictionaries'

export function Footer() {
  const { locale } = useApp()
  const content = dictionaries[locale]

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
    <footer className="footer-panel border-t border-white/8 py-8">
      <div className="grid gap-8 text-sm text-muted lg:grid-cols-[1.2fr_0.9fr_0.7fr_0.7fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <div className="logo-badge">
              <img src="/logo-for-applications.png" alt="Polygraph Business logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-semibold tracking-[0.18em] text-white">POLYGRAPH BUSINESS</div>
              <div className="mt-1 text-xs text-muted">{headerSubtitle}</div>
            </div>
          </Link>
          <p className="mt-5 max-w-sm leading-7">{content.footer.text}</p>
        </div>

        <div className="footer-business-card">
          <div className="text-xs uppercase tracking-[0.22em] text-accent">{content.footer.companyLabel}</div>
          <div className="mt-4 grid gap-3">
            {content.footer.companyItems.map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/84">
                <Check className="h-4 w-4 shrink-0 text-accent" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-muted">{content.footer.navLabel}</div>
          <nav className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.to} className="transition-colors hover:text-white" to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-muted">{content.footer.contactLabel}</div>
          <div className="mt-4 grid gap-2 text-xs">
            <a href={`tel:${content.ctaSection.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-white">{content.ctaSection.phone}</a>
            <a href={`mailto:${content.ctaSection.email}`} className="transition-colors hover:text-white break-all">{content.ctaSection.email}</a>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Send className="h-3 w-3 text-accent shrink-0" />
              @John_3355
            </a>
            <span>{content.contact.address}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-white/8 pt-6 text-xs text-muted">
        © {new Date().getFullYear()} Polygraph Business. All rights reserved.
      </div>
    </footer>
  )
}
