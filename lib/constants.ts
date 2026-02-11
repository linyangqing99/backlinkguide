import { getTypeFilterCounts, getDAFilterCounts, getPricingFilterCounts, platforms } from './platforms'

export interface DynamicFilterOption {
  label: string
  value: string
  count: number
}

const typeCounts = getTypeFilterCounts()
const daCounts = getDAFilterCounts()
const pricingCounts = getPricingFilterCounts()

export const TYPE_FILTERS: DynamicFilterOption[] = [
  { label: '产品发布平台', value: 'product-launch', count: typeCounts['product-launch'] || 0 },
  { label: 'AI 工具导航', value: 'ai-directory', count: typeCounts['ai-directory'] || 0 },
  { label: '创业展示平台', value: 'startup', count: typeCounts['startup'] || 0 },
  { label: '行业目录站', value: 'directory', count: typeCounts['directory'] || 0 },
  { label: '技术社区', value: 'tech-community', count: typeCounts['tech-community'] || 0 },
  { label: '内容平台', value: 'content', count: typeCounts['content'] || 0 },
]

export const DA_FILTERS: DynamicFilterOption[] = [
  { label: '高权重 (DA 80+)', value: 'high', count: daCounts.high || 0 },
  { label: '中权重 (DA 60-79)', value: 'medium', count: daCounts.medium || 0 },
  { label: '低权重 (DA 60以下)', value: 'low', count: daCounts.low || 0 },
]

export const PRICING_FILTERS: DynamicFilterOption[] = [
  { label: '免费', value: 'free', count: pricingCounts.free || 0 },
  { label: '付费', value: 'paid', count: pricingCounts.paid || 0 },
  { label: '免费增值', value: 'freemium', count: pricingCounts.freemium || 0 },
]

// 动态统计
const totalPlatforms = platforms.length
const avgDA = Math.round(platforms.reduce((sum, p) => sum + p.da, 0) / totalPlatforms)
const dofollowPercent = Math.round((platforms.filter(p => p.dofollow).length / totalPlatforms) * 100)

export const STATS = [
  { label: '收录平台', value: `${totalPlatforms}+` },
  { label: '平均 DA', value: `${avgDA}` },
  { label: 'Dofollow', value: `${dofollowPercent}%` },
  { label: '每周更新', value: '10+' },
]

export const ITEMS_PER_PAGE = 30
