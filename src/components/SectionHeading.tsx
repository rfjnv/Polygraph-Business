import { Sparkles } from 'lucide-react'

export function SectionHeading({
  label,
  title,
  description,
  center = false,
}: {
  label: string
  title: string
  description?: string
  center?: boolean
}) {
  return (
    <div className={`max-w-2xl space-y-4 ${center ? 'mx-auto text-center' : ''}`}>
      <div className={`inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-accent ${center ? 'mx-auto' : ''}`}>
        <Sparkles className="h-3.5 w-3.5 shrink-0" />
        <span className="break-words">{label}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-7 text-muted sm:text-lg">{description}</p>
      )}
    </div>
  )
}
