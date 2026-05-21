import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'

type Props = {
  value: string
  onChange: (value: string) => void
  options: string[]
  label?: string
}

export function SelectField({ value, onChange, options, label }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="field-shell">
      {label && <span>{label}</span>}
      <div className="select-field" ref={ref}>
        <button
          type="button"
          className="select-trigger"
          onClick={() => setIsOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className="select-value">{value}</span>
          <ChevronDown
            className={`h-4 w-4 text-muted shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div className="select-menu" role="listbox">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={option === value}
                onClick={() => { onChange(option); setIsOpen(false) }}
                className={`select-menu-item ${option === value ? 'select-menu-item-active' : ''}`}
              >
                <span className="flex-1 text-left">{option}</span>
                {option === value && <Check className="h-3.5 w-3.5 shrink-0 text-accent" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
