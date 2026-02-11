'use client'

import Link from 'next/link'
import { useState, useMemo, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import PageBackground from '@/components/PageBackground'
import PlatformCard from '@/components/PlatformCard'
import { filterAndSortPlatforms, platforms } from '@/lib/platforms'
import { TYPE_FILTERS, DA_FILTERS, PRICING_FILTERS, ITEMS_PER_PAGE } from '@/lib/constants'
import type { SortOption } from '@/lib/types'

function PlatformsContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<string[]>(
    categoryParam ? [categoryParam] : []
  )
  const [selectedDA, setSelectedDA] = useState<string[]>([])
  const [selectedPricing, setSelectedPricing] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<SortOption>('recommended')
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE)

  // URL 参数变化时更新筛选
  useEffect(() => {
    if (categoryParam) {
      setSelectedType([categoryParam])
    }
  }, [categoryParam])

  // 筛选变化时重置分页
  useEffect(() => {
    setDisplayCount(ITEMS_PER_PAGE)
  }, [searchQuery, selectedType, selectedDA, selectedPricing, sortBy])

  const filteredPlatforms = useMemo(
    () =>
      filterAndSortPlatforms({
        searchQuery,
        selectedTypes: selectedType,
        selectedDA,
        selectedPricing,
        sortBy,
      }),
    [searchQuery, selectedType, selectedDA, selectedPricing, sortBy]
  )

  const displayedPlatforms = filteredPlatforms.slice(0, displayCount)
  const hasMore = displayCount < filteredPlatforms.length

  const hasFilters = selectedType.length > 0 || selectedDA.length > 0 || selectedPricing.length > 0

  return (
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
            {platforms.length}+ 精选高质量外链平台
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="sticky top-24 p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-serif font-bold text-white">筛选条件</h2>
                {hasFilters && (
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
                  {TYPE_FILTERS.map((filter) => (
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
                  {DA_FILTERS.map((filter) => (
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
                  {PRICING_FILTERS.map((filter) => (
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
                onChange={(e) => setSortBy(e.target.value as SortOption)}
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
              {filteredPlatforms.length > 0
                ? `显示 1-${Math.min(displayCount, filteredPlatforms.length)} / 共 ${filteredPlatforms.length} 个平台`
                : '没有找到匹配的平台'}
            </div>

            {/* Platform Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedPlatforms.map((platform) => (
                <PlatformCard key={platform.slug} platform={platform} />
              ))}
            </div>

            {/* Empty State */}
            {filteredPlatforms.length === 0 && (
              <div className="text-center py-20">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-serif font-bold text-white mb-2">没有找到匹配的平台</h3>
                <p className="text-white/50 font-mono text-sm">尝试调整筛选条件或搜索关键词</p>
              </div>
            )}

            {/* Load More */}
            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => setDisplayCount((prev) => prev + ITEMS_PER_PAGE)}
                  className="px-8 py-3.5 bg-white/5 backdrop-blur-sm border border-primary-500/10 rounded-lg text-white font-mono font-medium hover:bg-white/10 hover:border-primary-500/30 transition-all glow-hover"
                >
                  LOAD MORE
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PlatformsPage() {
  return (
    <div className="min-h-screen bg-[#0a0e1a] relative overflow-hidden">
      <PageBackground />
      <Navbar />
      <Suspense fallback={
        <div className="relative pt-24 px-6 pb-20">
          <div className="max-w-7xl mx-auto text-center">
            <div className="text-white/50 font-mono">加载中...</div>
          </div>
        </div>
      }>
        <PlatformsContent />
      </Suspense>
    </div>
  )
}
