import foilAssortmentImage from '../../photos/1.png'
import consumablesImage from '../../photos/6.png'
import heroSceneImage from '../../photos/8.png'
import glossFoilImage from '../../photos/12.png'
import paperRollImage from '../../photos/14.png'
import matteFilmImage from '../../photos/16.png'
import warehouseImage from '../../photos/warehouse.png'

/** Fallback product/blog images when Supabase image_url is empty */
export const defaultProductImages = [
  paperRollImage,
  foilAssortmentImage,
  consumablesImage,
  glossFoilImage,
  matteFilmImage,
  warehouseImage,
  heroSceneImage,
  paperRollImage,
  foilAssortmentImage,
  consumablesImage,
  glossFoilImage,
  matteFilmImage,
] as const

export function resolveImageUrl(
  imageUrl: string | null | undefined,
  fallbackIndex: number,
): string {
  if (imageUrl?.trim()) return imageUrl
  return defaultProductImages[fallbackIndex % defaultProductImages.length]
}
