import { useApp } from '../context/AppContext'

type Props = {
  darkSrc: string
  lightSrc: string
  alt: string
  className?: string
  imageClassName?: string
  loading?: 'eager' | 'lazy'
}

export function ThemedImage({
  darkSrc,
  lightSrc,
  alt,
  className = '',
  imageClassName = '',
  loading = 'lazy',
}: Props) {
  const { theme } = useApp()
  const src = theme === 'light' ? lightSrc : darkSrc

  return (
    <div className={`themed-image ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`themed-image-layer themed-image-visible ${imageClassName}`}
      />
    </div>
  )
}
