import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Paperclip } from 'lucide-react'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ArticleCard from '@/components/ArticleCard'
import { SEED_ARTICLES, SEED_SESSIONS, ARTICLE_CATEGORIES, SEED_MENTORS } from '@/lib/data/seed'

// ─── Static params ─────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  return SEED_ARTICLES.map((a) => ({ slug: a.slug }))
}

// ─── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const article = SEED_ARTICLES.find((a) => a.slug === params.slug)
  return {
    title: article?.title,
    description: article?.excerpt,
    openGraph: {
      title: article?.title,
      description: article?.excerpt,
      type: 'article',
    },
  }
}

// ─── Rich content renderer ─────────────────────────────────────────────────────
// Supports special block types:
//   [MENTOR_NOTE|caption|imageSrc]  — handwritten note / map image block
//   [HIGHLIGHT_QUOTE|attribution]   — pull-quote with gold border
//   ## heading, ### subheading, **bold**

function renderContent(text: string, authorName: string): React.ReactNode[] {
  const blocks = text.split(/\n{2,}/)

  return blocks.map((block, blockIdx) => {
    const trimmed = block.trim()
    if (!trimmed) return null

    // ── Mentor note image block: [MENTOR_NOTE|caption|imageSrc]
    if (trimmed.startsWith('[MENTOR_NOTE|')) {
      const inner = trimmed.slice(13, -1)
      const [caption, imgSrc] = inner.split('|')
      return (
        <figure
          key={blockIdx}
          className="mentor-note-block my-8"
          style={{
            transform: `rotate(${(blockIdx % 3) - 1}deg)`,
          }}
        >
          <Paperclip
            className="pin-icon absolute top-0 right-4"
            style={{ color: '#C9A84C', width: 20, height: 20 }}
          />
          {imgSrc ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={imgSrc}
              alt={caption ?? 'Mentor note'}
              className="w-full rounded"
              loading="lazy"
            />
          ) : (
            <div
              className="w-full rounded flex items-center justify-center text-sm text-gray-400"
              style={{
                backgroundColor: '#F0EDE6',
                border: '2px dashed rgba(201,168,76,0.4)',
                minHeight: 180,
              }}
            >
              [ Mentor&apos;s handwritten notes / sketch ]
            </div>
          )}
          {caption && (
            <figcaption className="mt-2 text-xs italic text-gray-400 text-center">
              From {authorName}&apos;s personal notes — {caption}
            </figcaption>
          )}
        </figure>
      )
    }

    // ── Highlight quote block: [HIGHLIGHT_QUOTE|attribution\nquote text]
    if (trimmed.startsWith('[HIGHLIGHT_QUOTE|')) {
      const inner = trimmed.slice(17, -1)
      const [attribution, ...quoteParts] = inner.split('\n')
      const quoteText = quoteParts.join(' ').trim()
      return (
        <div key={blockIdx} className="highlight-quote my-8">
          <blockquote>{quoteText}</blockquote>
          {attribution && (
            <cite>— {attribution}</cite>
          )}
        </div>
      )
    }

    // ── ## h2
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={blockIdx} className="text-2xl font-bold mt-10 mb-4" style={{ color: '#1B3A6B' }}>
          {applyInline(trimmed.slice(3))}
        </h2>
      )
    }

    // ── ### h3
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={blockIdx} className="text-xl font-bold mt-8 mb-3" style={{ color: '#1B3A6B' }}>
          {applyInline(trimmed.slice(4))}
        </h3>
      )
    }

    // ── Multi-line block
    const lines = trimmed.split('\n')
    if (lines.length > 1) {
      return (
        <div key={blockIdx} className="space-y-3">
          {lines.map((line, i) => (
            <p key={i} className="text-gray-600 leading-8">{applyInline(line)}</p>
          ))}
        </div>
      )
    }

    // ── Regular paragraph
    return (
      <p key={blockIdx} className="text-gray-600 leading-8">
        {applyInline(trimmed)}
      </p>
    )
  }).filter(Boolean) as React.ReactNode[]
}

function applyInline(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold" style={{ color: '#1B3A6B' }}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  } catch { return dateStr }
}

function formatSessionDate(isoStr: string): string {
  try {
    return new Date(isoStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  } catch { return isoStr }
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = SEED_ARTICLES.find((a) => a.slug === params.slug)
  if (!article) notFound()

  const related = SEED_ARTICLES
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3)

  const upcomingSession = SEED_SESSIONS[0]

  const initials = article.author
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  // Find mentor by name match for the connect block
  const authorMentor = SEED_MENTORS.find(
    (m) => m.name.toLowerCase().includes(article.author.split(' ')[0].toLowerCase())
  )

  return (
    <>
      <Navbar />

      <div className="w-full bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <Link
            href="/knowledge"
            className="inline-block mb-8 text-sm hover:underline transition-colors"
            style={{ color: '#1B3A6B' }}
          >
            ← Knowledge Hub
          </Link>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">

            {/* ══ Article ════════════════════════════════════════════════ */}
            <main className="md:col-span-2">
              <article>

                <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: '#C9A84C' }}>
                  {article.category}
                </p>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-3xl" style={{ color: '#1B3A6B' }}>
                  {article.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
                  <span>{article.author}</span>
                  <span className="text-gray-300">·</span>
                  <span>{article.read_time}</span>
                  <span className="text-gray-300">·</span>
                  <span>{formatDate(article.published_at)}</span>
                </div>

                <hr className="my-7" style={{ borderColor: 'rgba(201,168,76,0.3)' }} />

                {/* Article content */}
                <div className="max-w-2xl space-y-6 text-base">
                  {renderContent(article.content, article.author)}
                </div>

                {/* ── Author card ───────────────────────────────────────── */}
                <div
                  className="mt-10 border-t pt-6 flex items-center gap-4"
                  style={{ borderColor: 'rgba(27,58,107,0.1)' }}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-sm uppercase text-white"
                    style={{ backgroundColor: '#1B3A6B' }}
                  >
                    {initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: '#1B3A6B' }}>{article.author}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {authorMentor?.mentor_category === 'veteran' ? 'Verified Veteran' : 'SSB Recommended Candidate'}
                    </p>
                  </div>
                </div>

                {/* ── Connect block ─────────────────────────────────────── */}
                <div
                  className="mt-10 rounded-xl p-6"
                  style={{ backgroundColor: '#F5F2EC', border: '1px solid rgba(201,168,76,0.35)' }}
                >
                  <p className="text-sm font-semibold mb-1" style={{ color: '#1B3A6B' }}>
                    Found this useful?
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    {article.author} is open to questions from aspirants preparing for their SSB.
                  </p>
                  {authorMentor ? (
                    <Link
                      href={`/mentors/${authorMentor.id}`}
                      className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
                    >
                      Connect with {article.author.split(' ')[0]}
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

              {/* ── Related articles ──────────────────────────────────── */}
              {related.length > 0 && (
                <div className="mt-14">
                  <h2 className="text-lg font-bold mb-4" style={{ color: '#1B3A6B' }}>
                    More from the Knowledge Hub
                  </h2>
                  <div className="divide-y" style={{ borderColor: 'rgba(27,58,107,0.08)' }}>
                    {related.map((rel) => (
                      <ArticleCard
                        key={rel.id}
                        slug={rel.slug}
                        title={rel.title}
                        excerpt={rel.excerpt}
                        category={rel.category}
                        author={rel.author}
                        read_time={rel.read_time}
                        published_at={rel.published_at}
                      />
                    ))}
                  </div>
                </div>
              )}
            </main>

            {/* ══ Sidebar ═══════════════════════════════════════════════ */}
            <aside className="md:col-span-1 flex flex-col gap-8">

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.15em] mb-2" style={{ color: '#1B3A6B' }}>
                  About SainikPath
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  India&apos;s first community-driven SSB mentorship platform. We connect aspirants with
                  people who have genuinely lived the journey — not coaches, but those who&apos;ve been there.
                </p>
                <Link
                  href="/signup"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
                  style={{ color: '#C9A84C' }}
                >
                  Join Free <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {upcomingSession && (
                <div
                  className="rounded-xl px-4 pb-4 pt-4"
                  style={{ borderTop: '3px solid #C9A84C', backgroundColor: '#F5F2EC' }}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: '#C9A84C' }}>
                    Upcoming Session
                  </p>
                  <h3 className="text-sm font-bold leading-snug" style={{ color: '#1B3A6B' }}>
                    {upcomingSession.title}
                  </h3>
                  <p className="mt-2 text-xs text-gray-500">
                    {upcomingSession.speaker_credentials}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatSessionDate(upcomingSession.scheduled_at)}
                  </p>
                  <Link
                    href="/sessions"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold"
                    style={{ color: '#1B3A6B' }}
                  >
                    Register →
                  </Link>
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.15em] mb-3" style={{ color: '#1B3A6B' }}>
                  Categories
                </h3>
                <ul className="space-y-1">
                  {ARTICLE_CATEGORIES.filter((c) => c !== 'All').map((c) => {
                    const isActive = c === article.category
                    return (
                      <li key={c}>
                        <Link
                          href={`/knowledge?category=${encodeURIComponent(c)}`}
                          className="block text-sm py-1 transition-colors"
                          style={isActive ? { fontWeight: 600, color: '#C9A84C' } : { color: '#6b7280' }}
                        >
                          {c}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>

            </aside>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}
