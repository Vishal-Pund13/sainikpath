import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SEED_SUCCESS_STORIES } from '@/lib/data/seed'

export const metadata: Metadata = {
  title: 'Success Stories | SainikPath',
  description:
    'Read first-hand accounts from SSB-recommended candidates — their journey through the board, what they learned, and how they finally got selected.',
}

const serviceColor: Record<string, string> = {
  Army: '#16a34a',
  Navy: '#2563eb',
  'Air Force': '#0ea5e9',
}

function getInitials(name: string) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')
}

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F5F2EC' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ backgroundColor: '#1B3A6B' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: '#C9A84C' }}>
            From Aspirants to Recommended
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-3xl">
            Their Journey. Your Inspiration.
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed" style={{ color: 'rgba(245,242,236,0.7)' }}>
            Every recommended candidate on SainikPath has shared their selection journey —
            the failures, the turning points, and what finally got them through.
          </p>
          <div className="mt-6 text-sm" style={{ color: 'rgba(245,242,236,0.45)' }}>
            {SEED_SUCCESS_STORIES.length} stories published
          </div>
        </div>
      </section>

      {/* Stories grid */}
      <section className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEED_SUCCESS_STORIES.map((story) => {
              const dot = serviceColor[story.service] ?? '#6b7280'
              return (
                <div
                  key={story.id}
                  className="flex flex-col rounded-xl bg-white p-6 hover:shadow-md transition-all"
                  style={{ border: '1px solid rgba(27,58,107,0.12)' }}
                >
                  {/* Author info */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black text-white"
                      style={{ backgroundColor: '#1B3A6B' }}
                    >
                      {getInitials(story.author_name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: '#1B3A6B' }}>{story.author_name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: dot }} />
                        <span className="text-xs text-gray-500">{story.service} · {story.entry_type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Board + date */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                      style={{ border: `1px solid ${dot}`, color: dot }}
                    >
                      {story.board}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      {new Date(story.recommended_on).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-base font-bold leading-snug mb-2" style={{ color: '#1B3A6B' }}>
                    {story.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1 mb-5">
                    {story.excerpt}
                  </p>

                  {/* CTA */}
                  <Link
                    href={`/success-stories/${story.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                    style={{ color: '#1B3A6B' }}
                  >
                    Read Story <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )
            })}
          </div>

          {SEED_SUCCESS_STORIES.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-gray-400 text-sm">No stories yet. Be the first to share yours.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#0F2347' }} className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: '#C9A84C' }}>
            Were you recommended?
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 max-w-xl mx-auto">
            Your story could be someone&apos;s turning point.
          </h2>
          <p className="text-sm max-w-md mx-auto leading-relaxed mb-8" style={{ color: 'rgba(245,242,236,0.5)' }}>
            Share your selection journey, write a few articles, and become a mentor.
            The next generation is looking for exactly what you know.
          </p>
          <Link
            href="/become-a-mentor"
            className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
          >
            Share Your Story
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
