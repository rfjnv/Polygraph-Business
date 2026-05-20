import type { LucideIcon } from 'lucide-react'

export type Locale = 'ru' | 'uz' | 'en'
export type Theme = 'dark' | 'light'

export type Feature = {
  icon: LucideIcon
  title: string
  text: string
}

export type ServiceCard = {
  icon: LucideIcon
  name: string
  description: string
}

export type BlogPost = {
  id: string
  category: string
  date: string
  title: string
  excerpt: string
  image: string
}

export type ProductItem = {
  id: string
  category: string
  name: string
  image: string
}
