import type { Dictionary } from '../data/dictionaries'
import type { Locale } from '../types'
import type { BlogPostRow, ContentRow, ProductRow, ServiceRow } from './supabase'

const SKIP_PREFIXES: Record<string, string[]> = {
  services: ['items'],
  products: ['items'],
  blog: ['posts'],
}

function shouldSkip(section: string, keyPath: string): boolean {
  const skips = SKIP_PREFIXES[section]
  if (!skips) return false
  return skips.some((p) => keyPath === p || keyPath.startsWith(`${p}.`))
}

function flattenValue(
  locale: Locale,
  section: string,
  keyPath: string,
  value: unknown,
  out: ContentRow[],
): void {
  if (shouldSkip(section, keyPath)) return

  if (typeof value === 'string') {
    out.push({ locale, section, key: keyPath, value })
    return
  }

  if (Array.isArray(value)) {
    out.push({ locale, section, key: keyPath, value: JSON.stringify(value) })
    return
  }

  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const next = keyPath ? `${keyPath}.${k}` : k
      flattenValue(locale, section, next, v, out)
    }
  }
}

export function dictionaryToContentRows(locale: Locale, dict: Dictionary): ContentRow[] {
  const rows: ContentRow[] = []
  for (const [section, data] of Object.entries(dict)) {
    flattenValue(locale, section, '', data, rows)
  }
  return rows
}

function setNested(target: Record<string, unknown>, keyPath: string, value: string): void {
  const parts = keyPath.split('.')
  let current = target
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i]!
    if (!(part in current) || typeof current[part] !== 'object' || current[part] === null) {
      current[part] = {}
    }
    current = current[part] as Record<string, unknown>
  }
  const last = parts[parts.length - 1]!
  const parsed = tryParseJson(value)
  current[last] = parsed
}

function tryParseJson(value: string): unknown {
  if (!value.startsWith('[') && !value.startsWith('{')) return value
  try {
    return JSON.parse(value) as unknown
  } catch {
    return value
  }
}

export function contentRowsToPartialDictionary(
  rows: ContentRow[],
  base: Dictionary,
): Dictionary {
  const merged = structuredClone(base) as unknown as Record<string, unknown>

  for (const row of rows) {
    if (!merged[row.section]) merged[row.section] = {}
    setNested(merged[row.section] as Record<string, unknown>, row.key, row.value)
  }

  return merged as unknown as Dictionary
}

export function productsToDictionaryItems(products: ProductRow[]): Dictionary['products']['items'] {
  return products
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((p) => ({ category: p.category, name: p.name }))
}

export function servicesToDictionaryItems(services: ServiceRow[]): Dictionary['services']['items'] {
  return services
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((s) => ({ name: s.name, description: s.description }))
}

export function blogPostsToDictionaryPosts(posts: BlogPostRow[]): Dictionary['blog']['posts'] {
  return posts
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((p) => ({
      category: p.category,
      date: p.post_date,
      title: p.title,
      excerpt: p.excerpt,
    }))
}

export function mergeRemoteIntoDictionary(
  base: Dictionary,
  contentRows: ContentRow[],
  products: ProductRow[],
  services: ServiceRow[],
  posts: BlogPostRow[],
): Dictionary {
  let dict = contentRowsToPartialDictionary(contentRows, base)
  if (products.length > 0) {
    dict = {
      ...dict,
      products: { ...dict.products, items: productsToDictionaryItems(products) },
    }
  }
  if (services.length > 0) {
    dict = {
      ...dict,
      services: { ...dict.services, items: servicesToDictionaryItems(services) },
    }
  }
  if (posts.length > 0) {
    dict = {
      ...dict,
      blog: { ...dict.blog, posts: blogPostsToDictionaryPosts(posts) },
    }
  }
  return dict
}

export const CONTENT_SECTIONS = [
  'meta',
  'nav',
  'hero',
  'about',
  'stats',
  'services',
  'products',
  'blog',
  'contact',
  'form',
  'footer',
  'trust',
  'ctaSection',
] as const

export type ContentSection = (typeof CONTENT_SECTIONS)[number]

export const SECTION_LABELS: Record<ContentSection, string> = {
  meta: 'SEO / Meta',
  nav: 'Навигация',
  hero: 'Главная — Hero',
  about: 'О компании',
  stats: 'Статистика',
  services: 'Услуги (заголовки)',
  products: 'Продукция (заголовки)',
  blog: 'Блог (заголовки)',
  contact: 'Контакты',
  form: 'Форма заявки',
  footer: 'Подвал',
  trust: 'Блок доверия',
  ctaSection: 'CTA секция',
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `post-${Date.now()}`
}
