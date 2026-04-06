import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Shield } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SEED_SUCCESS_STORIES, SEED_MENTORS } from '@/lib/data/seed'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return SEED_SUCCESS_STORIES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const story = SEED_SUCCESS_STORIES.find((s) => s.slug === params.slug)
  if (!story) return { title: 'Story Not Found | SainikPath' }
  return {
    title: `${story.title} | SainikPath`,
    description: story.excerpt,
  }
}

function getInitials(name: string) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')
}

const serviceColor: Record<string, string> = {
  Army: '#16a34a',
  Navy: '#2563eb',
  'Air Force': '#0ea5e9',
}

function renderContent(content: string) {
  return content.split('\n').map((line, i) => {
    if (line.startsWith('## ')) {
      return (
        <h2 key={i} className="text-xl font-bold mt-8 mb-3" style={{ color: '#1B3A6B' }}>
          {line.replace('## ', '')}
        </h2>
      )
    }
    if (line.trim() === '') return <div key={i} className="h-3" />
    const parts = line.split(/\*\*(.*?)\*\*/g)
    return (
      <p key={i} className="text-gray-700 leading-relaxed mb-0">
        {parts.map((part, j) =>
          j % 2 === 1 ? <strong key={j} className="font-semibold" style={{ color: '#1B3A6B' }}>{part}</strong> : part
        )}
      </p>
    )
  })
}

export default function SuccessStoryPage({ params }: PageProps) {
  const story = SEED_SUCCESS_STORIES.find((s) => s.slug === params.slug)
  if (!story) notFound()

  const mentor = SEED_MENTORS.find((m) => m.id === story.author_mentor_id)
  const dot = serviceColor[story.service] ?? '#6b7280'
  const otherStories = SEED_SUCCESS_STORIES.filter((s) => s.slug !== story.slug).slice(0, 2)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F5F2EC' }}>
      <Navbar />

      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <Link
            href="/success-stories"
            className="inline-flex items-center gap-1.5 text-sm hover:underline transition-colors mb-8"
            style={{ color: '#1B3A6B' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Stories
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* ── Story body ── */}
            <article className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: dot }} />
                <span className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: dot }}>
                  {story.service} · {story.entry_type}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-black leading-tight mb-6" style={{ color: '#1B3A6B' }}>
                {story.title}
              </h1>

              {/* Author + meta */}
              <div
                className="flex items-center gap-3 mb-8 pb-8 border-b"
                style={{ borderColor: 'rgba(27,58,107,0.1)' }}
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-black text-white"
                  style={{ backgroundColor: '#1B3A6B' }}
                >
                  {getInitials(story.author_name)}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: '#1B3A6B' }}>{story.author_name}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-gray-400">
                    <span>{story.board}</span>
                    <span>·</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>
                        Recommended {new Date(story.recommended_on).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Excerpt (pull quote) */}
              <blockquote
                className="pl-5 mb-8 italic text-gray-600 text-base leading-relaxed"
                style={{ borderLeft: '4px solid #C9A84C' }}
              >
                {story.excerpt}
              </blockquote>

              {/* Body */}
              <div className="space-y-1">
                {renderContent(story.content)}
              </div>

              {/* ── Connect block ── */}
              <div
                className="mt-12 rounded-xl p-6"
                style={{ backgroundColor: '#F5F2EC', border: '1px solid rgba(201,168,76,0.35)' }}
              >
                <p className="text-sm font-semibold mb-1" style={{ color: '#1B3A6B' }}>
                  Does this resonate with you?
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {story.author_name} is open to mentorship for aspirants preparing for their SSB.
                </p>
                {mentor ? (
                  <Link
                    href={`/mentors/${mentor.id}`}
                    className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
                  >
                    Get Guidance from {story.author_name.split(' ')[0]}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <Link
                    href="/mentors"
                    className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
                  >
                    View Mentor Directory
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </article>

            {/* ── Sidebar ── */}
            <aside className="lg:col-span-1 flex flex-col gap-6">

              {mentor && (
                <div
                  className="rounded-xl bg-white p-6 sticky top-20"
                  style={{ border: '1px solid rgba(27,58,107,0.12)' }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="h-4 w-4" style={{ color: '#C9A84C' }} />
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                      Get Guidance
                    </span>
                  </div>

                  <p className="text-sm font-semibold mb-1" style={{ color: '#1B3A6B' }}>
                    Resonate with this story?
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">
                    Connect with {story.author_name.split(' ')[0]} — read their full mentor profile
                    and request a mentorship session.
                  </p>

                  <div
                    className="flex items-center gap-3 rounded-lg p-3 mb-4"
                    style={{ border: '1px solid rgba(27,58,107,0.1)' }}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-black text-white"
                      style={{ backgroundColor: '#1B3A6B' }}
                    >
                      {getInitials(mentor.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: '#1B3A6B' }}>{mentor.name}</p>
                      <p className="text-xs text-gray-400">{mentor.board_cleared}</p>
                    </div>
                  </div>

                  <Link
                    href={`/mentors/${mentor.id}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
                    style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
                  >
                    View Profile &amp; Connect
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}

              {otherStories.length > 0 && (
                <div
                  className="rounded-xl bg-white p-5"
                  style={{ border: '1px solid rgba(27,58,107,0.12)' }}
                >
                  <h3 className="text-sm font-bold mb-4" style={{ color: '#1B3A6B' }}>More Stories</h3>
                  <div className="flex flex-col gap-4">
                    {otherStories.map((s) => {
                      const c = serviceColor[s.service] ?? '#6b7280'
                      return (
                        <Link
                          key={s.id}
                          href={`/success-stories/${s.slug}`}
                          className="group flex flex-col gap-1"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: c }} />
                            <span className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: c }}>
                              {s.service}
                            </span>
                          </div>
                          <p className="text-sm font-semibold leading-snug group-hover:underline transition-colors" style={{ color: '#1B3A6B' }}>
                            {s.title}
                          </p>
                          <p className="text-xs text-gray-400">{s.author_name}</p>
                        </Link>
                      )
                    })}
                  </div>
                  <Link
                    href="/success-stories"
                    className="mt-4 flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-gray-700 transition-colors"
                  >
                    View all stories <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      {/* Bottom CTA */}
      <section style={{ backgroundColor: '#0F2347' }} className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-1" style={{ color: '#C9A84C' }}>
              Find your mentor
            </p>
            <p className="text-white font-semibold text-lg">
              Browse mentors who cleared your board.
            </p>
          </div>
          <Link
            href="/mentors"
            className="shrink-0 inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            style={{ border: '1px solid rgba(255,255,255,0.3)' }}
          >
            Explore Mentors <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
