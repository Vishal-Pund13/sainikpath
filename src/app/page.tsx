import Link from 'next/link'
import { ArrowRight, CheckCircle, Users, BookOpen, Search } from 'lucide-react'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

import {
  SEED_MENTORS,
  SEED_ARTICLES,
  SEED_TESTIMONIALS,
} from '@/lib/data/seed'

function getInitials(name: string) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('')
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const featuredMentors = SEED_MENTORS.slice(0, 4)
  const featuredArticles = SEED_ARTICLES.slice(0, 3)

  return (
    <>
      <Navbar />

      {/* ══════════════════════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden min-h-[88vh] flex items-center"
        style={{ backgroundColor: '#F5F2EC' }}
      >
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          aria-hidden
          style={{
            backgroundImage: `radial-gradient(#1B3A6B 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-8">
            <span
              className="inline-block w-6 h-px"
              style={{ backgroundColor: '#C9A84C' }}
            />
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: '#C9A84C' }}
            >
              India&apos;s SSB Mentorship Community
            </p>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.0] tracking-tight max-w-3xl"
            style={{ color: '#1B3A6B' }}
          >
            Find Your Guide.
            <br />
            <span style={{ color: '#0F2347' }}>Serve Your Nation.</span>
          </h1>

          {/* Sub copy */}
          <p
            className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl"
            style={{ color: '#0F2347' }}
          >
            Real mentorship from those who&apos;ve cleared the SSB —
            recommended candidates, veterans, and academy alumni.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/mentors"
              className="inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#1B3A6B' }}
            >
              Find a Mentor
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/success-stories"
              className="inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold transition-colors"
              style={{ border: '2px solid #C9A84C', color: '#1B3A6B' }}
            >
              Read Success Stories
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-14 flex flex-wrap items-center gap-8 text-sm" style={{ color: 'rgba(27,58,107,0.55)' }}>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" style={{ color: '#C9A84C' }} />
              <span>Verified mentors across 20+ boards</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" style={{ color: '#C9A84C' }} />
              <span>Army · Navy · Air Force</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" style={{ color: '#C9A84C' }} />
              <span>Free to join</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ══════════════════════════════════════════════════════════════════════
          MISSION — full-width navy, parchment text, gold accent
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ backgroundColor: '#1B3A6B' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-3xl md:text-4xl font-black leading-tight mb-8" style={{ color: '#F5F2EC' }}>
            Not a coaching class. A community of those who&apos;ve been there.
          </h2>

          <div
            className="relative pl-6 py-4 mb-10"
            style={{ borderLeft: '4px solid #C9A84C' }}
          >
            <p className="text-lg leading-relaxed" style={{ color: 'rgba(245,242,236,0.85)' }}>
              This platform exists for one reason — to connect defence aspirants with people who have
              genuinely lived the journey. Our mentors are SSB-recommended candidates awaiting joining,
              veterans, medically discharged officers, and academy alumni. They guide you not because
              it is their job — but because they remember what it felt like to stand where you stand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: Users,
                title: 'Mentors Who\'ve Been There',
                desc: 'Recommended candidates, veterans, medical dischargees — people who lived the exact journey you\'re on.',
              },
              {
                icon: BookOpen,
                title: 'Real Stories & Articles',
                desc: 'First-hand accounts and guides written by mentors who cleared the board you\'re targeting.',
              },
              {
                icon: Search,
                title: 'Board-Specific Guidance',
                desc: 'Find a mentor who cleared your exact board — not generic SSB advice.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl p-6"
                style={{ backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(201,168,76,0.2)' }}
              >
                <Icon className="h-5 w-5 mb-4" style={{ color: '#C9A84C' }} strokeWidth={1.5} />
                <h3 className="text-sm font-bold mb-2" style={{ color: '#F5F2EC' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,242,236,0.6)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ══════════════════════════════════════════════════════════════════════
          HOW IT WORKS — 3 steps
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ backgroundColor: '#F5F2EC' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: '#C9A84C' }}
            >
              How it works
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black" style={{ color: '#1B3A6B' }}>
              Three steps to real guidance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Browse mentor profiles & read their stories',
                desc: 'Each mentor has a verified profile with their SSB board, entry scheme, success story, and articles they\'ve written.',
              },
              {
                step: '02',
                title: 'Explore articles written by your mentor',
                desc: 'Mentors share handwritten notes, personal strategies, and honest advice — not generic SSB prep content.',
              },
              {
                step: '03',
                title: 'Request mentorship — connect directly',
                desc: 'Reach out to a mentor who cleared your exact board and get guidance tailored to your preparation.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div
                  className="text-5xl font-black mb-4 leading-none"
                  style={{ color: '#C9A84C', opacity: 0.4 }}
                >
                  {step}
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#1B3A6B' }}>{title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ══════════════════════════════════════════════════════════════════════
          FEATURED MENTORS
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-start justify-between gap-4 mb-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#C9A84C' }}>
                Mentor Directory
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-black leading-tight" style={{ color: '#1B3A6B' }}>
                Real people. Real boards.
              </h2>
            </div>
            <Link
              href="/mentors"
              className="hidden md:flex items-center gap-1.5 text-sm font-semibold transition-colors mt-8"
              style={{ color: '#1B3A6B' }}
            >
              All mentors <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredMentors.map((mentor) => (
              <Link
                key={mentor.id}
                href={`/mentors/${mentor.id}`}
                className="group flex flex-col gap-4 rounded-xl bg-white p-5 hover:shadow-md transition-all"
                style={{ border: '1px solid rgba(27,58,107,0.12)' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0 text-white"
                  style={{ backgroundColor: '#1B3A6B' }}
                >
                  {getInitials(mentor.name)}
                </div>

                <div className="flex-1">
                  <div className="font-bold text-sm leading-tight" style={{ color: '#1B3A6B' }}>{mentor.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{mentor.board_cleared}</div>

                  {mentor.mentor_category === 'veteran' ? (
                    <span
                      className="inline-flex items-center gap-1 mt-2 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
                      style={{ backgroundColor: '#1B3A6B' }}
                    >
                      ★ Verified Veteran
                    </span>
                  ) : (
                    <span
                      className="inline-block mt-2 rounded-full px-2 py-0.5 text-[10px] font-medium"
                      style={{ backgroundColor: '#F5F2EC', color: '#1B3A6B', border: '1px solid #C9A84C' }}
                    >
                      SSB Recommended
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1">
                  {mentor.help_tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-2 py-0.5 text-[10px] text-gray-500"
                      style={{ border: '1px solid rgba(27,58,107,0.15)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-xs font-semibold group-hover:underline underline-offset-2" style={{ color: '#C9A84C' }}>
                  View profile →
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link
              href="/mentors"
              className="flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: '#1B3A6B' }}
            >
              See all mentors <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ══════════════════════════════════════════════════════════════════════
          KNOWLEDGE HUB — articles
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#F5F2EC' }} className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between gap-4 mb-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#C9A84C' }}>
                Knowledge Hub
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-black leading-tight" style={{ color: '#1B3A6B' }}>
                Written by people who&apos;ve been there.
              </h2>
            </div>
            <Link
              href="/knowledge"
              className="hidden md:flex items-center gap-1.5 text-sm font-semibold transition-colors mt-8"
              style={{ color: '#1B3A6B' }}
            >
              All articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="divide-y" style={{ borderColor: 'rgba(201,168,76,0.2)' }}>
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/knowledge/${article.slug}`}
                className="group flex items-start gap-6 py-7 hover:bg-white/60 transition-colors -mx-4 px-4 rounded-xl"
              >
                <div className="flex-1 min-w-0">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: '#C9A84C' }}
                  >
                    {article.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug transition-colors group-hover:opacity-70" style={{ color: '#1B3A6B' }}>
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-gray-500 line-clamp-2 max-w-xl">
                    {article.excerpt}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
                    <span>{article.author}</span>
                    <span>·</span>
                    <span>{article.read_time}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-[#C9A84C] transition-colors mt-1 flex-shrink-0" />
              </Link>
            ))}
          </div>

          <div className="mt-4 md:hidden">
            <Link href="/knowledge" className="text-sm font-semibold" style={{ color: '#1B3A6B' }}>
              More articles →
            </Link>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ══════════════════════════════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#C9A84C' }}>
            What aspirants say
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {SEED_TESTIMONIALS.slice(0, 2).map((t) => (
              <div
                key={t.name}
                className="rounded-xl bg-white p-7"
                style={{ border: '1px solid rgba(27,58,107,0.12)', boxShadow: '0 2px 8px rgba(27,58,107,0.04)' }}
              >
                <blockquote className="text-base leading-relaxed font-medium" style={{ color: '#1B3A6B' }}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                    style={{ backgroundColor: '#1B3A6B' }}
                  >
                    {t.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: '#1B3A6B' }}>{t.name}</div>
                    <div className="text-xs text-gray-400">{t.board}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-28" style={{ backgroundColor: '#0F2347' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
            style={{ color: '#C9A84C' }}
          >
            Join SainikPath
          </p>

          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            Find Your Guide.
            <br />
            <span style={{ color: '#C9A84C' }}>Serve Your Nation.</span>
          </h2>

          <p className="mt-8 text-lg max-w-md mx-auto leading-relaxed" style={{ color: 'rgba(245,242,236,0.6)' }}>
            Stop preparing in the dark. Find someone who cleared your board and
            ask them everything.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href="/mentors"
              className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-bold transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#1B3A6B', color: '#F5F2EC' }}
            >
              Find a Mentor
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/become-a-mentor"
              className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-bold transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
            >
              Become a Mentor
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
