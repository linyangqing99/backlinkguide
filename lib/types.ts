export type PricingType = 'free' | 'paid' | 'freemium'
export type DifficultyLevel = '简单' | '中等' | '困难'
export type PlatformTypeSlug =
  | 'product-launch' | 'ai-directory' | 'startup'
  | 'directory' | 'tech-community' | 'content'

export interface TutorialStep {
  step: number
  title: string
  description: string
  tip?: string
}

export interface PlatformNote {
  type: 'warning' | 'tip' | 'info'
  content: string
}

export interface Platform {
  name: string
  slug: string
  logo: string
  url: string
  type: string
  typeSlug: PlatformTypeSlug
  description: string
  fullDescription?: string
  da: number
  dr: number
  rating: number
  dofollow: boolean
  pricing: PricingType
  difficulty: DifficultyLevel
  reviewTime: string
  tutorial?: TutorialStep[]
  notes?: PlatformNote[]
  tags?: string[]
  featured?: boolean
  addedAt?: string
  order?: number
}

export interface Category {
  name: string
  slug: PlatformTypeSlug
  icon: string
  description: string
  count: number
  avgDA: number
}

export interface FilterOption {
  label: string
  value: string
  count: number
}

export type SortOption = 'recommended' | 'da-high' | 'da-low' | 'difficulty-easy' | 'newest'
export type DAFilterValue = 'high' | 'medium' | 'low'
