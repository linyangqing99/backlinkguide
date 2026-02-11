import { Category } from './types'
import { platforms } from './platforms'

function buildCategories(): Category[] {
  const defs: { name: string; slug: Category['slug']; icon: string; description: string }[] = [
    { name: '产品发布平台', slug: 'product-launch', icon: '🚀', description: '提交产品获取曝光和外链' },
    { name: 'AI 工具导航', slug: 'ai-directory', icon: '🤖', description: 'AI 工具专属目录站' },
    { name: '创业展示平台', slug: 'startup', icon: '💼', description: '创业公司和项目展示' },
    { name: '行业目录站', slug: 'directory', icon: '📁', description: '各行业专业目录' },
    { name: '技术社区', slug: 'tech-community', icon: '💻', description: '开发者和技术社区' },
    { name: '内容平台', slug: 'content', icon: '✍️', description: '博客和内容发布平台' },
  ]

  return defs.map((def) => {
    const matched = platforms.filter((p) => p.typeSlug === def.slug)
    const count = matched.length
    const avgDA = count > 0 ? Math.round(matched.reduce((sum, p) => sum + p.da, 0) / count) : 0
    return { ...def, count, avgDA }
  })
}

export const categories: Category[] = buildCategories()
