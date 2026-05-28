import newDark1 from '../../photos/new-dark-1.png'
import newDark2 from '../../photos/new-dark-2.png'
import newDark3 from '../../photos/new-dark-3.png'
import newDark4 from '../../photos/new-dark-4.png'
import newDark5 from '../../photos/new-dark-5.png'
import newDark6 from '../../photos/new-dark-6.png'
import newDark7 from '../../photos/new-dark-7.png'
import newDark8 from '../../photos/new-dark-8.png'
import newDark9 from '../../photos/new-dark-9.png'
import newDark10 from '../../photos/new-dark-10.png'
import newDark11 from '../../photos/new-dark-11.png'
import newDark12 from '../../photos/new-dark-12.png'
import newLight1 from '../../photos/new-light-1.png'
import newLight2 from '../../photos/new-light-2.png'
import newLight3 from '../../photos/new-light-3.png'
import newLight4 from '../../photos/new-light-4.png'
import newLight5 from '../../photos/new-light-5.png'
import newLight6 from '../../photos/new-light-6.png'
import newLight7 from '../../photos/new-light-7.png'
import newLight8 from '../../photos/new-light-8.png'
import newLight9 from '../../photos/new-light-9.png'
import newLight10 from '../../photos/new-light-10.png'
import newLight11 from '../../photos/new-light-11.png'
import newLight12 from '../../photos/new-light-12.png'
import type { Theme } from '../types'

/** Fallback product images when Supabase image_url is empty */
export const defaultProductImagesByTheme = {
  dark: [
    newDark1,
    newDark2,
    newDark3,
    newDark4,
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
    newLight1,
    newLight2,
    newLight3,
    newLight4,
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
