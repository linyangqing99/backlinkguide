import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import PageBackground from '@/components/PageBackground'
import { getPlatformBySlug, getAllPlatformSlugs } from '@/lib/platforms'

export async function generateStaticParams() {
  return getAllPlatformSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const platform = getPlatformBySlug(params.slug)
  if (!platform) return { title: '平台未找到' }
  return {
    title: `${platform.name} - 外链提交指南 | BacklinkGuide`,
    description: platform.fullDescription || platform.description,
  }
}

export default function PlatformDetailPage({ params }: { params: { slug: string } }) {
  const platform = getPlatformBySlug(params.slug)
  if (!platform) notFound()

  const noteStyles = {
    warning: {
      bg: 'from-red-500/10 to-orange-500/5',
      border: 'border-red-500/20',
      icon: '⚠️',
      label: '注意',
      labelColor: 'text-red-400',
    },
    tip: {
      bg: 'from-accent-500/10 to-accent-500/5',
      border: 'border-accent-500/20',
      icon: '💡',
      label: '技巧',
      labelColor: 'text-accent-400',
    },
    info: {
      bg: 'from-white/5 to-white/[0.02]',
      border: 'border-white/10',
      icon: 'ℹ️',
      label: '信息',
      labelColor: 'text-white/60',
    },
  }

  return (
    <div className="min-h-screen bg-[#0a0e1a] relative overflow-hidden">
      <PageBackground />
      <Navbar />

      <div className="relative pt-24 px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm font-mono text-white/40">
            <Link href="/" className="hover:text-primary-400 transition-colors">首页</Link>
            <span>/</span>
            <Link href="/platforms" className="hover:text-primary-400 transition-colors">平台列表</Link>
            <span>/</span>
            <span className="text-white/60">{platform.name}</span>
          </nav>

          {/* Platform Header */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 mb-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Logo */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 flex items-center justify-center">
                  <span className="text-3xl font-bold font-mono gradient-text">
                    {platform.logo}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl font-serif font-bold text-white mb-1">
                      {platform.name}
                    </h1>
                    <p className="text-sm font-mono text-white/50">{platform.type}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: platform.rating }).map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {platform.dofollow && (
                    <span className="badge badge-success">DOFOLLOW</span>
                  )}
                  <span className={`badge ${platform.pricing === 'free' ? 'badge-accent' : 'badge-primary'}`}>
                    {platform.pricing === 'free' ? 'FREE' : platform.pricing === 'paid' ? 'PAID' : 'FREEMIUM'}
                  </span>
                  <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.1)', color: 'rgba(255, 255, 255, 0.6)' }}>
                    {platform.difficulty}
                  </span>
                  <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.1)', color: 'rgba(255, 255, 255, 0.6)' }}>
                    审核: {platform.reviewTime}
                  </span>
                </div>

                {/* DA/DR Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="text-xs font-mono text-white/40 mb-1">Domain Authority</div>
                    <div className="text-2xl font-bold gradient-text font-mono">{platform.da}</div>
                    <div className="progress-bar mt-2">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" style={{ width: `${platform.da}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-white/40 mb-1">Domain Rating</div>
                    <div className="text-2xl font-bold gradient-text font-mono">{platform.dr}</div>
                    <div className="progress-bar mt-2">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" style={{ width: `${platform.dr}%` }} />
                    </div>
                  </div>
                </div>

                {/* Visit Button */}
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-mono font-semibold hover:scale-105 transition-transform glow-hover"
                >
                  访问官网
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Description */}
          {platform.fullDescription && (
            <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 mb-8">
              <h2 className="text-xl font-serif font-bold text-white mb-4">平台介绍</h2>
              <p className="text-white/60 leading-relaxed">{platform.fullDescription}</p>
            </div>
          )}

          {/* Tutorial Steps */}
          {platform.tutorial && platform.tutorial.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-serif font-bold text-white mb-6">提交教程</h2>
              <div className="space-y-4">
                {platform.tutorial.map((step) => (
                  <div
                    key={step.step}
                    className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10"
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/20 flex items-center justify-center">
                        <span className="text-sm font-bold font-mono gradient-text">{step.step}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-serif font-bold text-white mb-2">{step.title}</h3>
                        <p className="text-sm text-white/60 leading-relaxed">{step.description}</p>
                        {step.tip && (
                          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent-500/10 border border-accent-500/20">
                            <span className="text-xs">💡</span>
                            <span className="text-xs font-mono text-accent-400">{step.tip}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {platform.notes && platform.notes.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-serif font-bold text-white mb-6">注意事项</h2>
              <div className="space-y-4">
                {platform.notes.map((note, index) => {
                  const style = noteStyles[note.type]
                  return (
                    <div
                      key={index}
                      className={`p-5 rounded-xl bg-gradient-to-br ${style.bg} backdrop-blur-sm border ${style.border}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-lg">{style.icon}</span>
                        <div>
                          <span className={`text-xs font-mono ${style.labelColor} uppercase tracking-wider`}>
                            {style.label}
                          </span>
                          <p className="text-sm text-white/60 mt-1 leading-relaxed">{note.content}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Tags */}
          {platform.tags && platform.tags.length > 0 && (
            <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 mb-8">
              <h2 className="text-sm font-mono text-white/40 uppercase tracking-wider mb-3">标签</h2>
              <div className="flex flex-wrap gap-2">
                {platform.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back Link */}
          <div className="text-center">
            <Link
              href="/platforms"
              className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors font-mono text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              返回平台列表
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
