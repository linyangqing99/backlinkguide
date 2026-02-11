import Link from 'next/link'
import { Platform } from '@/lib/types'

interface PlatformCardProps {
  platform: Platform
  className?: string
}

export default function PlatformCard({ platform, className = '' }: PlatformCardProps) {
  return (
    <Link
      href={`/platforms/${platform.slug}`}
      className={`group relative p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10 hover:border-primary-500/30 card-hover ${className}`}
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
            <span className="badge badge-success">DOFOLLOW</span>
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
  )
}
