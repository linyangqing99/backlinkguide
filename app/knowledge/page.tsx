import Link from 'next/link'
import Navbar from '@/components/Navbar'
import PageBackground from '@/components/PageBackground'

const articles = [
  {
    title: '什么是外链？为什么它对 SEO 很重要？',
    slug: 'what-is-backlink',
    description: '外链（Backlink）是从其他网站指向你网站的链接。搜索引擎将外链视为"投票"，高质量外链越多，你的网站在搜索结果中的排名就越高。',
    category: '基础概念',
    icon: '📖',
  },
  {
    title: 'Dofollow vs Nofollow：有什么区别？',
    slug: 'dofollow-vs-nofollow',
    description: 'Dofollow 链接会传递权重（Link Juice），直接影响 SEO 排名。Nofollow 链接不传递权重，但仍然能带来流量和品牌曝光。两者都有价值。',
    category: '基础概念',
    icon: '🔗',
  },
  {
    title: 'DA 和 DR 是什么？如何理解这些指标？',
    slug: 'da-dr-explained',
    description: 'DA（Domain Authority）是 Moz 的指标，DR（Domain Rating）是 Ahrefs 的指标。两者都衡量网站的权威性，分数 0-100，越高越好。',
    category: '基础概念',
    icon: '📊',
  },
  {
    title: '独立开发者外链建设策略',
    slug: 'indie-dev-backlink-strategy',
    description: '作为独立开发者，你不需要大预算也能建设高质量外链。从产品目录提交、技术博客、开源项目三个方向入手，循序渐进。',
    category: '实战策略',
    icon: '🎯',
  },
  {
    title: '如何选择适合你的外链平台？',
    slug: 'choose-right-platform',
    description: '不是所有平台都适合你的产品。根据产品类型（SaaS、AI 工具、移动应用）、目标市场、预算来选择最合适的外链平台。',
    category: '实战策略',
    icon: '🧭',
  },
  {
    title: '外链提交的最佳实践和常见错误',
    slug: 'best-practices',
    description: '避免批量提交、垃圾外链、关键词堆砌等常见错误。遵循自然、多样化、高质量的原则，让外链建设事半功倍。',
    category: '实战策略',
    icon: '✅',
  },
  {
    title: '如何撰写高转化的产品描述？',
    slug: 'write-product-description',
    description: '好的产品描述不仅能提高审核通过率，还能吸引用户点击。掌握 AIDA 框架，突出价值主张，使用具体数据。',
    category: '技巧提升',
    icon: '✍️',
  },
  {
    title: '外链效果追踪：如何衡量 ROI？',
    slug: 'track-backlink-roi',
    description: '使用 Google Search Console、Ahrefs、SEMrush 等工具追踪外链效果。关注引荐流量、关键词排名变化、域名权重提升等指标。',
    category: '技巧提升',
    icon: '📈',
  },
]

const categoryGroups = [
  { name: '基础概念', description: '从零开始理解外链和 SEO' },
  { name: '实战策略', description: '可直接执行的外链建设方案' },
  { name: '技巧提升', description: '进阶技巧和效果优化' },
]

export default function KnowledgePage() {
  return (
    <div className="min-h-screen bg-[#0a0e1a] relative overflow-hidden">
      <PageBackground />
      <Navbar />

      <div className="relative pt-24 px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <div className="inline-block mb-4">
              <span className="text-xs font-mono text-primary-400 tracking-wider">KNOWLEDGE BASE</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              外链知识库
            </h1>
            <p className="text-white/60 font-mono max-w-2xl mx-auto">
              从基础概念到实战策略，帮你系统掌握外链建设的核心知识
            </p>
          </div>

          {/* Category Groups */}
          {categoryGroups.map((group) => (
            <div key={group.name} className="mb-16">
              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-white mb-2">{group.name}</h2>
                <p className="text-sm font-mono text-white/50">{group.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles
                  .filter((a) => a.category === group.name)
                  .map((article) => (
                    <div
                      key={article.slug}
                      className="group p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 hover:border-primary-500/30 card-hover"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-xl">{article.icon}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-serif font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-sm text-white/50 leading-relaxed">
                            {article.description}
                          </p>
                          <div className="mt-3">
                            <span className="badge badge-primary">{article.category}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="text-center p-10 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10">
            <h2 className="text-2xl font-serif font-bold text-white mb-3">
              准备好开始实践了吗？
            </h2>
            <p className="text-white/50 font-mono mb-6">
              浏览我们精选的外链平台，开始构建你的外链组合
            </p>
            <Link
              href="/platforms"
              className="inline-flex px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-mono font-semibold hover:scale-105 transition-transform glow-hover"
            >
              浏览平台列表
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
