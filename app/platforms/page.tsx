'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function PlatformsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<string[]>([])
  const [selectedDA, setSelectedDA] = useState<string[]>([])
  const [selectedPricing, setSelectedPricing] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('recommended')

  return (
    <div className="min-h-screen bg-[#0a0e1a] relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 grid-pattern opacity-40" />
      <div className="fixed inset-0 dot-pattern opacity-20" />

      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-accent-900/20" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#0a0e1a]/80 border-b border-primary-500/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-accent-400 rounded-lg blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg font-mono">B</span>
                </div>
              </div>
              <div>
                <span className="text-lg font-serif font-bold gradient-text">
                  BacklinkGuide
                </span>
                <div className="text-xs font-mono text-white/40">外链提交指南</div>
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/platforms" className="text-primary-400 transition-colors text-sm font-medium">
                平台列表
              </Link>
              <Link href="/knowledge" className="text-white/70 hover:text-primary-400 transition-colors text-sm font-medium">
                知识库
              </Link>
              <Link href="/about" className="text-white/70 hover:text-primary-400 transition-colors text-sm font-medium">
                关于
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative pt-24 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="inline-block mb-4">
              <span className="text-xs font-mono text-primary-400 tracking-wider">PLATFORMS</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              平台列表
            </h1>
            <p className="text-white/60 font-mono">
              100+ 精选高质量外链平台
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              <div className="sticky top-24 p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-serif font-bold text-white">筛选条件</h2>
                  {(selectedType.length > 0 || selectedDA.length > 0 || selectedPricing.length > 0) && (
                    <button
                      onClick={() => {
                        setSelectedType([])
                        setSelectedDA([])
                        setSelectedPricing([])
                      }}
                      className="text-xs font-mono text-primary-400 hover:text-primary-300 transition-colors"
                    >
                      RESET
                    </button>
                  )}
                </div>

                {/* Type Filter */}
                <div className="space-y-3 mb-6">
                  <h3 className="text-xs font-mono text-white/40 uppercase tracking-wider">
                    类型
                  </h3>
                  <div className="space-y-2">
                    {typeFilters.map((filter) => (
                      <label
                        key={filter.value}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={selectedType.includes(filter.value)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedType([...selectedType, filter.value])
                              } else {
                                setSelectedType(selectedType.filter((t) => t !== filter.value))
                              }
                            }}
                            className="w-4 h-4 rounded border-primary-500/30 bg-transparent checked:bg-primary-500 checked:border-primary-500 transition-colors appearance-none cursor-pointer"
                          />
                          {selectedType.includes(filter.value) && (
                            <svg className="absolute inset-0 w-4 h-4 text-white pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="text-sm text-white/70 group-hover:text-white transition-colors flex-1">
                          {filter.label}
                        </span>
                        <span className="text-xs font-mono text-white/40">{filter.count}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* DA Filter */}
                <div className="space-y-3 mb-6 pt-6 border-t border-white/10">
                  <h3 className="text-xs font-mono text-white/40 uppercase tracking-wider">
                    权重
                  </h3>
                  <div className="space-y-2">
                    {daFilters.map((filter) => (
                      <label
                        key={filter.value}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={selectedDA.includes(filter.value)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedDA([...selectedDA, filter.value])
                              } else {
                                setSelectedDA(selectedDA.filter((d) => d !== filter.value))
                              }
                            }}
                            className="w-4 h-4 rounded border-primary-500/30 bg-transparent checked:bg-primary-500 checked:border-primary-500 transition-colors appearance-none cursor-pointer"
                          />
                          {selectedDA.includes(filter.value) && (
                            <svg className="absolute inset-0 w-4 h-4 text-white pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="text-sm text-white/70 group-hover:text-white transition-colors flex-1">
                          {filter.label}
                        </span>
                        <span className="text-xs font-mono text-white/40">{filter.count}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Pricing Filter */}
                <div className="space-y-3 pt-6 border-t border-white/10">
                  <h3 className="text-xs font-mono text-white/40 uppercase tracking-wider">
                    费用
                  </h3>
                  <div className="space-y-2">
                    {pricingFilters.map((filter) => (
                      <label
                        key={filter.value}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={selectedPricing.includes(filter.value)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedPricing([...selectedPricing, filter.value])
                              } else {
                                setSelectedPricing(selectedPricing.filter((p) => p !== filter.value))
                              }
                            }}
                            className="w-4 h-4 rounded border-primary-500/30 bg-transparent checked:bg-primary-500 checked:border-primary-500 transition-colors appearance-none cursor-pointer"
                          />
                          {selectedPricing.includes(filter.value) && (
                            <svg className="absolute inset-0 w-4 h-4 text-white pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="text-sm text-white/70 group-hover:text-white transition-colors flex-1">
                          {filter.label}
                        </span>
                        <span className="text-xs font-mono text-white/40">{filter.count}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Search and Sort */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* Search */}
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="搜索平台名称或关键词..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-5 py-3.5 bg-white/5 backdrop-blur-sm border border-primary-500/10 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary-500/50 focus:bg-white/10 transition-all font-mono text-sm"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-5 py-3.5 bg-white/5 backdrop-blur-sm border border-primary-500/10 rounded-lg text-white focus:outline-none focus:border-primary-500/50 transition-all cursor-pointer font-mono text-sm"
                >
                  <option value="recommended">推荐</option>
                  <option value="da-high">权重从高到低</option>
                  <option value="da-low">权重从低到高</option>
                  <option value="difficulty-easy">难度从易到难</option>
                  <option value="newest">最新添加</option>
                </select>
              </div>

              {/* Results Count */}
              <div className="mb-6 text-sm font-mono text-white/50">
                显示 1-30 / 共 100 个平台
              </div>

              {/* Platform Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {platforms.map((platform) => (
                  <Link
                    key={platform.slug}
                    href={`/platforms/${platform.slug}`}
                    className="group relative p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 hover:border-primary-500/30 card-hover"
                  >
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 flex items-center justify-center">
                              <span className="text-xl font-bold font-mono gradient-text">
                                {platform.logo}
                              </span>
                            </div>
                          </div>
                          <div>
                            <h3 className="text-base font-serif font-bold text-white group-hover:text-primary-400 transition-colors">
                              {platform.name}
                            </h3>
                            <p className="text-xs font-mono text-white/50">
                              {platform.type}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-0.5">
                          {Array.from({ length: platform.rating }).map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-white/60 line-clamp-2 leading-relaxed">
                        {platform.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {platform.dofollow && (
                          <span className="badge badge-success">
                            DOFOLLOW
                          </span>
                        )}
                        <span className={`badge ${
                          platform.pricing === 'free'
                            ? 'badge-accent'
                            : 'badge-primary'
                        }`}>
                          {platform.pricing === 'free' ? 'FREE' : platform.pricing === 'paid' ? 'PAID' : 'FREEMIUM'}
                        </span>
                        <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.1)', color: 'rgba(255, 255, 255, 0.6)' }}>
                          {platform.difficulty}
                        </span>
                      </div>

                      {/* Stats */}
                      <div className="pt-4 border-t border-white/10">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="text-xs font-mono text-white/40 mb-1">DA / DR</div>
                            <div className="text-base font-bold gradient-text">
                              {platform.da} / {platform.dr}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-mono text-white/40 mb-1">审核时间</div>
                            <div className="text-sm text-white/60 font-mono">
                              {platform.reviewTime}
                            </div>
                          </div>
                        </div>

                        {/* DA Progress Bar */}
                        <div className="progress-bar">
                          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" style={{ width: `${platform.da}%` }} />
                        </div>
                      </div>
                    </div>

                    {/* Hover Gradient */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/5 group-hover:to-accent-500/5 transition-all pointer-events-none" />
                  </Link>
                ))}
              </div>

              {/* Load More */}
              <div className="mt-12 text-center">
                <button className="px-8 py-3.5 bg-white/5 backdrop-blur-sm border border-primary-500/10 rounded-lg text-white font-mono font-medium hover:bg-white/10 hover:border-primary-500/30 transition-all glow-hover">
                  LOAD MORE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const typeFilters = [
  { label: '产品发布平台', value: 'product-launch', count: 20 },
  { label: 'AI 工具导航', value: 'ai-directory', count: 15 },
  { label: '创业展示平台', value: 'startup', count: 15 },
  { label: '行业目录站', value: 'directory', count: 20 },
  { label: '技术社区', value: 'tech-community', count: 10 },
  { label: '内容平台', value: 'content', count: 20 },
]

const daFilters = [
  { label: '高权重 (DA 80+)', value: 'high', count: 30 },
  { label: '中权重 (DA 60-79)', value: 'medium', count: 45 },
  { label: '低权重 (DA 60以下)', value: 'low', count: 25 },
]

const pricingFilters = [
  { label: '免费', value: 'free', count: 70 },
  { label: '付费', value: 'paid', count: 20 },
  { label: '免费增值', value: 'freemium', count: 10 },
]

const platforms = [
  {
    name: 'Product Hunt',
    slug: 'product-hunt',
    logo: 'PH',
    type: '产品发布平台',
    description: '全球最大的产品发布平台，每日排名机制，社区投票',
    da: 90,
    dr: 85,
    rating: 5,
    dofollow: true,
    pricing: 'free',
    difficulty: '简单',
    reviewTime: '即时',
  },
  {
    name: 'Hacker News',
    slug: 'hacker-news',
    logo: 'HN',
    type: '技术社区',
    description: 'Y Combinator 旗下科技创业社区，高质量讨论',
    da: 86,
    dr: 82,
    rating: 5,
    dofollow: true,
    pricing: 'free',
    difficulty: '中等',
    reviewTime: '即时',
  },
  {
    name: 'SaaSHub',
    slug: 'saashub',
    logo: 'SH',
    type: 'SaaS 目录',
    description: 'SaaS 产品目录，产品对比功能，用户评价系统',
    da: 72,
    dr: 68,
    rating: 4,
    dofollow: true,
    pricing: 'free',
    difficulty: '简单',
    reviewTime: '1-2 天',
  },
  {
    name: 'Indie Deals',
    slug: 'indie-deals',
    logo: 'ID',
    type: '独立开发者',
    description: '独立开发者社区，产品促销平台，社区氛围友好',
    da: 70,
    dr: 65,
    rating: 4,
    dofollow: true,
    pricing: 'free',
    difficulty: '简单',
    reviewTime: '1-3 天',
  },
  {
    name: 'Toolify',
    slug: 'toolify',
    logo: 'TF',
    type: 'AI 工具导航',
    description: '28,000+ AI 工具，459 分类，中文友好',
    da: 75,
    dr: 70,
    rating: 4,
    dofollow: true,
    pricing: 'freemium',
    difficulty: '简单',
    reviewTime: '1-2 天',
  },
  {
    name: 'Futurepedia',
    slug: 'futurepedia',
    logo: 'FP',
    type: 'AI 工具导航',
    description: 'AI 工具目录，每日推荐，社区活跃',
    da: 78,
    dr: 73,
    rating: 5,
    dofollow: true,
    pricing: 'freemium',
    difficulty: '中等',
    reviewTime: '2-3 天',
  },
]
