import { useState, type FormEvent } from 'react'
import { Check, Mail, MapPin, MessageSquareText, Phone, Send, Sparkles } from 'lucide-react'
import { ArrowRight } from 'lucide-react'

const TELEGRAM_URL = 'https://t.me/John_3355'
const WECHAT_URL = 'https://u.wechat.com/kJRHSluCmqmgmbVVUJROEW0?s=2'
import { useApp } from '../context/AppContext'
import { dictionaries } from '../data/dictionaries'
import { MotionSection } from '../components/MotionSection'

type ContactFormState = {
  name: string
  company: string
  phone: string
  email: string
  requestType: string
  quantity: string
  details: string
}

const telegramConfigured = Boolean(import.meta.env.VITE_TELEGRAM_BOT_TOKEN && import.meta.env.VITE_TELEGRAM_CHAT_ID)
const emailConfigured = Boolean(import.meta.env.VITE_EMAIL_ENDPOINT || import.meta.env.VITE_EMAILJS_SERVICE_ID)

async function submitRequest(_: ContactFormState) {
  if (!telegramConfigured && !emailConfigured) throw new Error('MISSING_CONFIG')
  return Promise.resolve()
}

export function ContactPage() {
  const { locale } = useApp()
  const content = dictionaries[locale]
  const form = content.form
  const contact = content.contact

  const [formState, setFormState] = useState<ContactFormState>({
    name: '',
    company: '',
    phone: '',
    email: '',
    requestType: form.options[0],
    quantity: '',
    details: '',
  })
  const [submitMessage, setSubmitMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const isMissingRequired =
      !formState.name.trim() || !(formState.phone.trim() || formState.email.trim()) || !formState.details.trim()
    if (isMissingRequired) { setSubmitMessage(form.validation); return }
    setIsSubmitting(true)
    try {
      await submitRequest(formState)
      setSubmitMessage(form.success)
    } catch {
      setSubmitMessage(form.missingConfig)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* PAGE HERO */}
      <MotionSection className="section-space">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            {contact.label}
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
            {contact.title}
          </h1>
          <p className="mt-6 text-base leading-7 text-muted sm:text-lg max-w-2xl">
            {contact.description}
          </p>
        </div>
      </MotionSection>

      {/* CONTACT + FORM */}
      <MotionSection className="section-space border-t border-white/8" delay={0.05}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Contact info */}
          <div className="space-y-4">
            <div className="glass-panel rounded-[2rem] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.22em] text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{content.ctaSection.label}</span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-white">
                {content.ctaSection.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">{content.ctaSection.description}</p>

              <div className="mt-6 grid gap-3">
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="contact-chip hover:border-accent/30 transition-colors">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <span>{contact.phone}</span>
                </a>
                <a href={`mailto:${contact.email}`} className="contact-chip hover:border-accent/30 transition-colors">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="break-all">{contact.email}</span>
                </a>
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-chip hover:border-accent/30 transition-colors">
                  <Send className="h-4 w-4 shrink-0 text-accent" />
                  <span>Telegram: @John_3355</span>
                </a>
                <a href={WECHAT_URL} target="_blank" rel="noopener noreferrer" className="contact-chip hover:border-accent/30 transition-colors">
                  <MessageSquareText className="h-4 w-4 shrink-0 text-accent" />
                  <span>WeChat</span>
                </a>
                <div className="contact-chip">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" />
                  <span>{contact.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-panel rounded-[2rem] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.04em] text-white">{form.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{form.description}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/6 p-3">
                <MessageSquareText className="h-5 w-5 text-accent" />
              </div>
            </div>

            <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field-shell">
                  <span>{form.fields.name}</span>
                  <input
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder={form.placeholders.name}
                  />
                </label>
                <label className="field-shell">
                  <span>{form.fields.company}</span>
                  <input
                    value={formState.company}
                    onChange={(e) => setFormState((s) => ({ ...s, company: e.target.value }))}
                    placeholder={form.placeholders.company}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field-shell">
                  <span>{form.fields.phone}</span>
                  <input
                    value={formState.phone}
                    onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                    placeholder={form.placeholders.phone}
                  />
                </label>
                <label className="field-shell">
                  <span>{form.fields.email}</span>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder={form.placeholders.email}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field-shell">
                  <span>{form.fields.requestType}</span>
                  <select
                    value={formState.requestType}
                    onChange={(e) => setFormState((s) => ({ ...s, requestType: e.target.value }))}
                  >
                    {form.options.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label className="field-shell">
                  <span>{form.fields.quantity}</span>
                  <input
                    value={formState.quantity}
                    onChange={(e) => setFormState((s) => ({ ...s, quantity: e.target.value }))}
                    placeholder={form.placeholders.quantity}
                  />
                </label>
              </div>

              <label className="field-shell">
                <span>{form.fields.details}</span>
                <textarea
                  rows={5}
                  value={formState.details}
                  onChange={(e) => setFormState((s) => ({ ...s, details: e.target.value }))}
                  placeholder={form.placeholders.details}
                />
              </label>

              <button
                type="submit"
                className="primary-button w-full justify-center sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? '...' : form.submit}
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-sm leading-6 text-muted">{form.consent}</p>
              {submitMessage && <p className="text-sm leading-6 text-accent">{submitMessage}</p>}
            </form>

            <div className="mt-6 rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
              <div className="text-sm font-medium text-white">{form.channelsTitle}</div>
              <p className="mt-2 text-sm leading-6 text-muted">{form.channelsDescription}</p>
            </div>
          </div>
        </div>
      </MotionSection>
    </>
  )
}
