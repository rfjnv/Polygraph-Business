import { useApp } from '../context/AppContext'

/**
 * Returns the appropriate image URL based on the current theme.
 * Pass the dark-mode image first, then the light-mode image.
 *
 * @example
 * const hero = useThemedImage(heroDark, heroLight)
 * <img src={hero} />
 */
export function useThemedImage(darkImage: string, lightImage: string): string {
  const { theme } = useApp()
  return theme === 'dark' ? darkImage : lightImage
}
