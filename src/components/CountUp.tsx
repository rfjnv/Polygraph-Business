import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export function CountUp({ value, duration = 1.8 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [displayed, setDisplayed] = useState('0')

  useEffect(() => {
    if (!isInView) return

    const digits = value.replace(/[^0-9]/g, '')
    const suffix = value.replace(/[0-9]/g, '')
    const target = parseInt(digits)

    if (isNaN(target) || target === 0) {
      setDisplayed(value)
      return
    }

    // For year-like numbers (2018), count from target-18 so animation is still fast
    const start = target > 1000 ? target - 18 : 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(start + (target - start) * eased)
      setDisplayed(current.toString() + suffix)
      if (progress < 1) requestAnimationFrame(tick)
      else setDisplayed(value)
    }

    requestAnimationFrame(tick)
  }, [isInView, value, duration])

  return <span ref={ref}>{displayed}</span>
}
