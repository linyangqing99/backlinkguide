import Link from 'next/link'
import Navbar from '@/components/Navbar'
import PageBackground from '@/components/PageBackground'
import PlatformCard from '@/components/PlatformCard'
import { getFeaturedPlatforms } from '@/lib/platforms'
import { categories } from '@/lib/categories'
import { STATS } from '@/lib/constants'

export default function HomePage() {
  const featuredPlatforms = getFeaturedPlatforms()

  return (
    <div className="min-h-screen bg-[#0a0e1a] relative overflow-hidden">
      <PageBackground />
      <Navbar />

      <div className="relative">
        {/* Hero Section */}
        <section className="pt-36 pb-20 px-6">
          <div className="max-w-4xl mx-auto text-center fade-in">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
              <span className="text-xs font-mono text-primary-400 tracking-wider">
                100+ PLATFORMS · WEEKLY UPDATED
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              精选高质量
              <span className="gradient-text"> 外链平台 </span>
              提交指南
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-mono leading-relaxed">
              帮独立开发者快速找到高权重外链平台，附详细提交教程，节省你的研究时间
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/platforms"
                className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-mono font-semibold hover:scale-105 transition-transform glow-hover"
              >
                浏览全部平台
              </Link>
              <Link
                href="/knowledge"
                className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-primary-500/20 text-white rounded-lg font-mono font-medium hover:bg-white/10 hover:border-primary-500/40 transition-all"
              >
                外链知识库
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`text-center p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 card-hover slide-up delay-${(index + 2) * 100}`}
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2 font-mono">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/50 font-mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Platforms */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-xs font-mono text-primary-400 tracking-wider">FEATURED</span>
                <h2 className="text-3xl font-serif font-bold text-white mt-2">
                  精选平台
                </h2>
              </div>
              <Link
                href="/platforms"
                className="text-primary-400 hover:text-primary-300 transition-colors text-sm font-mono flex items-center gap-2"
              >
                VIEW ALL
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Platform Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {featuredPlatforms.map((platform, index) => (
                <PlatformCard
                  key={platform.slug}
                  platform={platform}
                  className={`slide-up delay-${(index + 3) * 100}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <span className="text-xs font-mono text-primary-400 tracking-wider">CATEGORIES</span>
              <h2 className="text-3xl font-serif font-bold text-white mt-2">
                按分类浏览
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category, index) => (
                <Link
                  key={category.slug}
                  href={`/platforms?category=${category.slug}`}
                  className={`group relative p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 hover:border-primary-500/30 card-hover slide-up delay-${Math.min((index + 3) * 100, 600)}`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">{category.icon}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-serif font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-white/50 mb-3 leading-relaxed">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-mono text-white/40">{category.count} 个平台</span>
                        <span className="font-mono gradient-text font-semibold">DA {category.avgDA}</span>
                      </div>

                      {/* Avg DA Progress Bar */}
                      <div className="progress-bar mt-2">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" style={{ width: `${category.avgDA}%` }} />
                      </div>
                    </div>
                  </div>

                  {/* Hover Gradient */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/5 group-hover:to-accent-500/5 transition-all pointer-events-none" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="p-12 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                准备好提升你的 SEO 排名了吗？
              </h2>
              <p className="text-lg text-white/60 mb-8 font-mono">
                加入数千名独立开发者，开始构建高质量的外链组合
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/platforms"
                  className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-mono font-semibold hover:scale-105 transition-transform glow-hover"
                >
                  开始探索
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-primary-500/20 text-white rounded-lg font-mono font-medium hover:bg-white/10 hover:border-primary-500/40 transition-all"
                >
                  了解更多
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-primary-500/10 py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm font-mono">B</span>
                </div>
                <span className="text-sm font-serif font-bold gradient-text">BacklinkGuide</span>
              </div>
              <div className="flex items-center gap-8">
                <Link href="/platforms" className="text-white/50 hover:text-primary-400 transition-colors text-sm font-mono">
                  平台列表
                </Link>
                <Link href="/knowledge" className="text-white/50 hover:text-primary-400 transition-colors text-sm font-mono">
                  知识库
                </Link>
                <Link href="/about" className="text-white/50 hover:text-primary-400 transition-colors text-sm font-mono">
                  关于
                </Link>
              </div>
              <div className="text-sm text-white/30 font-mono">
                © 2026 BacklinkGuide
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
