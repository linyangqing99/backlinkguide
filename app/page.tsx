import Link from 'next/link'

export default function HomePage() {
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
              <Link href="/platforms" className="text-white/70 hover:text-primary-400 transition-colors text-sm font-medium">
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
              {stats.map((stat, index) => (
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
                <Link
                  key={platform.slug}
                  href={`/platforms/${platform.slug}`}
                  className={`group relative p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 hover:border-primary-500/30 card-hover slide-up delay-${(index + 3) * 100}`}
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
                    </div>

                    {/* Description */}
                    <p className="text-sm text-white/60 line-clamp-2 leading-relaxed">
                      {platform.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {platform.dofollow && (
                        <span className="badge badge-success">DOFOLLOW</span>
                      )}
                      <span className={`badge ${
                        platform.pricing === 'free'
                          ? 'badge-accent'
                          : 'badge-primary'
                      }`}>
                        {platform.pricing === 'free' ? 'FREE' : 'FREEMIUM'}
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
                        <div className="flex gap-0.5">
                          {Array.from({ length: platform.rating }).map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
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

const stats = [
  { label: '收录平台', value: '100+' },
  { label: '平均 DA', value: '75' },
  { label: 'Dofollow', value: '80%' },
  { label: '每周更新', value: '10+' },
]

const featuredPlatforms = [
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
    pricing: 'free' as const,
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
    pricing: 'free' as const,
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
    pricing: 'freemium' as const,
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
    pricing: 'free' as const,
  },
]

const categories = [
  {
    name: '产品发布平台',
    slug: 'product-launch',
    icon: '🚀',
    description: '提交产品获取曝光和外链',
    count: 20,
    avgDA: 85,
  },
  {
    name: 'AI 工具导航',
    slug: 'ai-directory',
    icon: '🤖',
    description: 'AI 工具专属目录站',
    count: 15,
    avgDA: 75,
  },
  {
    name: '创业展示平台',
    slug: 'startup',
    icon: '💼',
    description: '创业公司和项目展示',
    count: 15,
    avgDA: 80,
  },
  {
    name: '行业目录站',
    slug: 'directory',
    icon: '📁',
    description: '各行业专业目录',
    count: 20,
    avgDA: 70,
  },
  {
    name: '技术社区',
    slug: 'tech-community',
    icon: '💻',
    description: '开发者和技术社区',
    count: 10,
    avgDA: 85,
  },
  {
    name: '内容平台',
    slug: 'content',
    icon: '✍️',
    description: '博客和内容发布平台',
    count: 20,
    avgDA: 90,
  },
]
