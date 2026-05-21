import { useApp } from '../context/AppContext'

type Props = {
  darkSrc: string
  lightSrc: string
  alt: string
  className?: string
  imageClassName?: string
}

export function ThemedImage({ darkSrc, lightSrc, alt, className = '', imageClassName = '' }: Props) {
  const { theme } = useApp()
  const isLight = theme === 'light'

  return (
    <div className={`themed-image ${className}`}>
      <img
        src={darkSrc}
        alt={alt}
        className={`themed-image-layer ${isLight ? 'themed-image-hidden' : 'themed-image-visible'} ${imageClassName}`}
      />
      <img
        src={lightSrc}
        alt=""
        aria-hidden="true"
        className={`themed-image-layer ${isLight ? 'themed-image-visible' : 'themed-image-hidden'} ${imageClassName}`}
      />
    </div>
  )
}
