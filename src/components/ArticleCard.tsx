'use client'

import Link from 'next/link'
import { specStyle } from '@/lib/data/specializations'

interface ArticleCardProps {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  read_time: string
  published_at: string
  specialization?: string
}


function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export default function ArticleCard({
  slug,
  title,
  excerpt,
  category,
  author,
  read_time,
  published_at,
  specialization,
}: ArticleCardProps) {
  return (
    <Link
      href={`/knowledge/${slug}`}
      className="group flex flex-col gap-3 py-5 px-2 transition-colors duration-150 hover:bg-[#F5F2EC]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A6B] rounded-sm"
      style={{ borderBottom: '1px solid rgba(201,168,76,0.2)' }}
    >
      {/* Category + Specialization */}
      <div className="flex items-center gap-2 flex-wrap">
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: '#C9A84C' }}
        >
          {category}
        </span>
        {specialization && (
          <span className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold" style={specStyle(specialization)}>
            {specialization}
          </span>
        )}
      </div>

      {/* Title */}
      <h3
        className="line-clamp-2 text-xl font-bold leading-snug transition-colors group-hover:opacity-70"
        style={{ color: '#0F2347' }}
      >
        {title}
      </h3>

      {/* Excerpt */}
      <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-gray-500">{excerpt}</p>

      {/* Meta row */}
      <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
        <span>{read_time}</span>
        <span>{formatDate(published_at)}</span>
        <span className="ml-auto">{author}</span>
      </div>
    </Link>
  )
}
