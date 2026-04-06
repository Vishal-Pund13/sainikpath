'use client'

import Link from 'next/link'
import { Star } from 'lucide-react'
import { toast } from 'sonner'

interface MentorCardProps {
  id: string
  name: string
  board_cleared: string
  service: string
  entry_type: string
  bio: string
  help_tags: string[]
  sessions_count: number
  is_verified: boolean
  mentor_category: 'veteran' | 'recommended'
  mentor_badge?: string
  one_line_background?: string
  articles_count?: number
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

export default function MentorCard({
  id,
  name,
  board_cleared,
  service,
  entry_type,
  bio,
  help_tags,
  sessions_count,
  mentor_category,
  mentor_badge,
  one_line_background,
  articles_count = 0,
}: MentorCardProps) {
  const visibleTags = help_tags.slice(0, 3)

  function handleConnect() {
    toast('Coming Soon', {
      description: 'Direct mentor connections launching soon. Join the waitlist!',
    })
  }

  const badgeLabel = mentor_badge ?? (mentor_category === 'veteran' ? 'Verified Veteran' : 'SSB Recommended')
  const background = one_line_background ?? `${service} · ${entry_type} · ${board_cleared}`

  return (
    <div
      className="relative flex flex-col gap-4 rounded-xl bg-white p-5 transition-all duration-200 hover:shadow-md"
      style={{ border: '1px solid rgba(27,58,107,0.12)', boxShadow: '0 1px 4px rgba(27,58,107,0.04)' }}
    >
      {/* Badge — top right */}
      <div className="absolute top-4 right-4">
        {mentor_category === 'veteran' ? (
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
            style={{ backgroundColor: '#1B3A6B' }}
          >
            <Star className="h-2.5 w-2.5 fill-current" style={{ color: '#C9A84C' }} />
            {badgeLabel}
          </span>
        ) : (
          <span
            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium"
            style={{ backgroundColor: '#F5F2EC', color: '#1B3A6B', border: '1px solid #C9A84C' }}
          >
            {badgeLabel}
          </span>
        )}
      </div>

      {/* Avatar + identity */}
      <div className="flex items-start gap-3 mt-1">
        <div
          className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full text-base font-bold text-white"
          style={{ backgroundColor: '#1B3A6B' }}
        >
          {getInitials(name)}
        </div>

        <div className="min-w-0 flex-1 pt-0.5 pr-24">
          <h3 className="truncate text-base font-semibold" style={{ color: '#1B3A6B' }}>{name}</h3>
          <p className="mt-0.5 text-xs text-gray-500 leading-snug">{background}</p>
        </div>
      </div>

      {/* Bio */}
      <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">{bio}</p>

      {/* Help tags */}
      {visibleTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium"
              style={{ color: '#1B3A6B', border: '1px solid rgba(27,58,107,0.18)' }}
            >
              {tag}
            </span>
          ))}
          {help_tags.length > 3 && (
            <span className="inline-flex items-center px-2 py-0.5 text-[11px] text-gray-400">
              +{help_tags.length - 3} more
            </span>
          )}
        </div>
      )}

      {/* Meta row */}
      <p className="text-xs text-gray-400">
        <span className="font-semibold" style={{ color: '#1B3A6B' }}>{sessions_count}</span> sessions
        {articles_count > 0 && (
          <>
            {' '}·{' '}
            <span className="font-semibold" style={{ color: '#1B3A6B' }}>{articles_count}</span> articles
          </>
        )}
      </p>

      {/* Action buttons */}
      <div className="flex items-center justify-between pt-1 border-t" style={{ borderColor: 'rgba(27,58,107,0.1)' }}>
        <Link
          href={`/mentors/${id}`}
          className="inline-flex items-center justify-center rounded-md px-4 h-8 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
          style={{ backgroundColor: '#1B3A6B' }}
        >
          View Profile
        </Link>
        <button
          onClick={handleConnect}
          className="inline-flex items-center justify-center rounded-md px-4 h-8 text-xs font-semibold hover:opacity-90 transition-opacity"
          style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
        >
          Request Mentorship
        </button>
      </div>
    </div>
  )
}
