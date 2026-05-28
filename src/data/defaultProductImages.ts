import newDark1 from '../../photos/new-dark-1.webp'
import newDark2 from '../../photos/new-dark-2.webp'
import newDark3 from '../../photos/new-dark-3.webp'
import newDark4 from '../../photos/new-dark-4.webp'
import newDark5 from '../../photos/new-dark-5.webp'
import newDark6 from '../../photos/new-dark-6.webp'
import newDark7 from '../../photos/new-dark-7.webp'
import newDark8 from '../../photos/new-dark-8.webp'
import newDark9 from '../../photos/new-dark-9.webp'
import newDark10 from '../../photos/new-dark-10.webp'
import newDark11 from '../../photos/new-dark-11.webp'
import newDark12 from '../../photos/new-dark-12.webp'
import newLight1 from '../../photos/new-light-1.webp'
import newLight2 from '../../photos/new-light-2.webp'
import newLight3 from '../../photos/new-light-3.webp'
import newLight4 from '../../photos/new-light-4.webp'
import newLight5 from '../../photos/new-light-5.webp'
import newLight6 from '../../photos/new-light-6.webp'
import newLight7 from '../../photos/new-light-7.webp'
import newLight8 from '../../photos/new-light-8.webp'
import newLight9 from '../../photos/new-light-9.webp'
import newLight10 from '../../photos/new-light-10.webp'
import newLight11 from '../../photos/new-light-11.webp'
import newLight12 from '../../photos/new-light-12.webp'
import type { Theme } from '../types'

/** Fallback product images when Supabase image_url is empty */
export const defaultProductImagesByTheme = {
  dark: [
    newDark4,
    newDark1,
    newDark2,
    newDark3,
    newDark5,
    newDark6,
    newDark7,
    newDark8,
    newDark9,
    newDark10,
    newDark11,
    newDark12,
  ],
  light: [
    newLight4,
    newLight1,
    newLight2,
    newLight3,
    newLight5,
    newLight6,
    newLight7,
    newLight8,
    newLight9,
    newLight10,
    newLight11,
    newLight12,
  ],
} as const

export function getDefaultProductImages(theme: Theme): string[] {
  return [...defaultProductImagesByTheme[theme]]
}

export function resolveImageUrl(
  imageUrl: string | null | undefined,
  fallbackIndex: number,
  theme: Theme,
): string {
  if (imageUrl?.trim()) return imageUrl
  const themeImages = defaultProductImagesByTheme[theme]
  return themeImages[fallbackIndex % themeImages.length]
}
