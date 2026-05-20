import { localeNames, supportedLocales } from '../../context/AppContext'
import type { Locale } from '../../types'

type LocaleTabsProps = {
  locale: Locale
  onChange: (locale: Locale) => void
}

export function LocaleTabs({ locale, onChange }: LocaleTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {supportedLocales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          className={
            l === locale
              ? 'primary-button !py-2 !px-4 text-sm'
              : 'secondary-button !py-2 !px-4 text-sm'
          }
        >
          {localeNames[l]}
        </button>
      ))}
    </div>
  )
}
