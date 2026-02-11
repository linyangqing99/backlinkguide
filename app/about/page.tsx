import Link from 'next/link'
import Navbar from '@/components/Navbar'
import PageBackground from '@/components/PageBackground'
import { platforms } from '@/lib/platforms'

export default function AboutPage() {
  const totalPlatforms = platforms.length
  const avgDA = Math.round(platforms.reduce((sum, p) => sum + p.da, 0) / totalPlatforms)
  const dofollowCount = platforms.filter((p) => p.dofollow).length

  return (
    <div className="min-h-screen bg-[#0a0e1a] relative overflow-hidden">
      <PageBackground />
      <Navbar />

      <div className="relative pt-24 px-6 pb-20">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <div className="inline-block mb-4">
              <span className="text-xs font-mono text-primary-400 tracking-wider">ABOUT</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              关于 BacklinkGuide
            </h1>
            <p className="text-white/60 font-mono">
              帮独立开发者高效获取高质量外链
            </p>
          </div>

          {/* Mission */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 mb-8">
            <h2 className="text-xl font-serif font-bold text-white mb-4">我们的使命</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              作为独立开发者，你的时间应该花在打磨产品上，而不是花几十个小时研究哪些平台可以提交外链、怎么提交、效果如何。
            </p>
            <p className="text-white/60 leading-relaxed mb-4">
              BacklinkGuide 的目标很简单：把我们验证过的高质量外链平台整理出来，附上详细的提交教程和注意事项，让你可以直接照着做。
            </p>
            <p className="text-white/60 leading-relaxed">
              每个平台都经过人工验证，确保链接有效、提交流程准确、DA/DR 数据真实。我们每周更新数据，淘汰失效平台，添加新发现的优质渠道。
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10">
              <div className="text-2xl font-bold gradient-text font-mono mb-1">{totalPlatforms}+</div>
              <div className="text-xs font-mono text-white/50">收录平台</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10">
              <div className="text-2xl font-bold gradient-text font-mono mb-1">{avgDA}</div>
              <div className="text-xs font-mono text-white/50">平均 DA</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10">
              <div className="text-2xl font-bold gradient-text font-mono mb-1">{dofollowCount}</div>
              <div className="text-xs font-mono text-white/50">Dofollow 平台</div>
            </div>
          </div>

          {/* What We Do */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 mb-8">
            <h2 className="text-xl font-serif font-bold text-white mb-6">我们提供什么</h2>
            <div className="space-y-4">
              {[
                { icon: '🔍', title: '平台筛选', desc: '按类型、权重、费用等维度快速找到适合你的平台' },
                { icon: '📝', title: '提交教程', desc: '每个平台都有详细的分步提交教程，照着做就行' },
                { icon: '⚠️', title: '注意事项', desc: '标注每个平台的坑和技巧，帮你避免常见错误' },
                { icon: '📊', title: '数据验证', desc: 'DA/DR 数据定期更新，确保信息准确可靠' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="text-base font-serif font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-white/50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Target Audience */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 mb-8">
            <h2 className="text-xl font-serif font-bold text-white mb-4">适合谁用</h2>
            <div className="flex flex-wrap gap-3">
              {['独立开发者', 'SaaS 创业者', 'AI 工具开发者', '个人站长', 'SEO 从业者', '内容创作者'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-lg bg-white/5 border border-primary-500/10 text-sm font-mono text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              href="/platforms"
              className="inline-flex px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-mono font-semibold hover:scale-105 transition-transform glow-hover"
            >
              开始浏览平台
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
