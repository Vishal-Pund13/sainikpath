import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, ArrowRight, BookOpen, FileText } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import RequestSessionButton from '@/components/RequestSessionButton'
import { SEED_MENTORS, SEED_SESSIONS, SEED_ARTICLES, SEED_SUCCESS_STORIES } from '@/lib/data/seed'
import { specStyle } from '@/lib/data/specializations'

interface PageProps {
  params: { id: string }
}

export async function generateStaticParams() {
  return SEED_MENTORS.map((m) => ({ id: m.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const mentor = SEED_MENTORS.find((m) => m.id === params.id)
  if (!mentor) return { title: 'Mentor Not Found | SainikPath' }
  return {
    title: `${mentor.name} — ${mentor.board_cleared} | SainikPath`,
    description: `${mentor.name} cleared ${mentor.board_cleared} via ${mentor.entry_type}. ${mentor.bio.slice(0, 140)}`,
  }
}

function getInitials(name: string): string {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')
}

function formatSessionDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function formatSessionTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
}

export default function MentorProfilePage({ params }: PageProps) {
  const mentor = SEED_MENTORS.find((m) => m.id === params.id)
  if (!mentor) notFound()

  const relatedMentors = SEED_MENTORS.filter((m) => m.board_cleared === mentor.board_cleared && m.id !== mentor.id)
  const featuredSession = SEED_SESSIONS[0]

  // Articles written by this mentor
  const mentorArticles = SEED_ARTICLES.filter((a) => a.author === mentor.name)

  // Success story (if any)
  const successStory = mentor.success_story_slug
    ? SEED_SUCCESS_STORIES.find((s) => s.slug === mentor.success_story_slug)
    : null

  const isAmbassador = mentor.is_ambassador
  const isVeteran = mentor.mentor_category === 'veteran'

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EC]">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back link */}
          <Link href="/mentors" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8">
            ← All Mentors
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* ── Main column ── */}
            <div className="lg:col-span-2 flex flex-col gap-6">

              {/* Profile header */}
              <div className="rounded-lg border border-gray-100 bg-white p-6">
                <div className="flex items-start gap-5">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-xl font-black"
                    style={{ backgroundColor: '#1B3A6B', color: 'white' }}
                  >
                    {getInitials(mentor.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h1 className="text-2xl font-bold text-[#1B3A6B]">{mentor.name}</h1>
                      {isVeteran ? (
                        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white" style={{ backgroundColor: '#1B3A6B' }}>
                          ★ Verified Veteran
                        </span>
                      ) : (
                        <span className="rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ backgroundColor: '#F5F2EC', color: '#1B3A6B', border: '1px solid #1B3A6B' }}>
                          Recommended Candidate
                        </span>
                      )}
                      {mentor.is_verified && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400">
                          <CheckCircle className="h-3.5 w-3.5" /> Verified
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold" style={{ color: '#1B3A6B' }}>
                      Cleared {mentor.board_cleared}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                  <span className="font-medium text-[#1B3A6B]">{mentor.service}</span>
                  <span className="text-gray-300">·</span>
                  <span>{mentor.entry_type}</span>
                  <span className="text-gray-300">·</span>
                  <span>{mentor.year_cleared}</span>
                  <span className="text-gray-300">·</span>
                  <span>{mentor.attempts} {mentor.attempts === 1 ? 'attempt' : 'attempts'}</span>
                  <span className="text-gray-300">·</span>
                  <span>{mentor.sessions_count} sessions</span>
                </div>
              </div>

              {/* Areas of Expertise */}
              {mentor.specializations && mentor.specializations.length > 0 && (
                <div className="rounded-lg border border-gray-100 bg-white p-6">
                  <h2 className="text-base font-bold text-[#1B3A6B] mb-4">Areas of Expertise</h2>
                  <div className="flex flex-wrap gap-2">
                    {mentor.specializations.map((s) => (
                      <span key={s} className="rounded-full px-3 py-1 text-xs font-semibold" style={specStyle(s)}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Success Story preview (recommended candidates only) */}
              {successStory && (
                <div className="rounded-lg border border-gray-100 bg-white p-6" style={{ borderLeft: '3px solid #1B3A6B' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="h-4 w-4 text-gray-400" />
                    <h2 className="text-base font-bold text-[#1B3A6B]">Their Selection Story</h2>
                  </div>
                  <p className="text-sm font-semibold text-[#1B3A6B] mb-2">{successStory.title}</p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{successStory.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mb-4">
                    <span>{successStory.service} · {successStory.entry_type}</span>
                    <span>Recommended {new Date(successStory.recommended_on).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
                  </div>
                  <Link
                    href={`/success-stories/${successStory.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold hover:opacity-80 transition-opacity"
                    style={{ color: '#1B3A6B' }}
                  >
                    Read the full story <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {/* Articles written by this mentor */}
              {mentorArticles.length > 0 && (
                <div className="rounded-lg border border-gray-100 bg-white p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="h-4 w-4 text-gray-400" />
                    <h2 className="text-base font-bold text-[#1B3A6B]">Articles by {mentor.name.split(' ').pop()}</h2>
                  </div>
                  <div className="flex flex-col divide-y divide-gray-100">
                    {mentorArticles.map((article) => (
                      <Link
                        key={article.id}
                        href={`/knowledge/${article.slug}`}
                        className="group flex items-start justify-between gap-4 py-4 first:pt-0 hover:bg-gray-50/50 -mx-2 px-2 rounded-md transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#1B3A6B' }}>
                              {article.category}
                            </span>
                            {article.specialization && (
                              <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={specStyle(article.specialization)}>
                                {article.specialization}
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-semibold text-[#1B3A6B] mt-0.5 leading-snug group-hover:text-[#1B3A6B] transition-colors">
                            {article.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">{article.read_time}</p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-[#1B3A6B] transition-colors shrink-0 mt-1" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Bio / Experience */}
              <div className="rounded-lg border border-gray-100 bg-white p-6">
                <h2 className="text-base font-bold text-[#1B3A6B] mb-4">
                  {isVeteran ? 'Background & Service' : 'My SSB Experience'}
                </h2>
                <div className="prose prose-sm prose-gray max-w-none text-gray-600 leading-relaxed">
                  {mentor.bio.split('\n').map((para, i) => (
                    <p key={i} className="mb-3 last:mb-0">{para}</p>
                  ))}
                </div>
              </div>

              {/* What I Can Help With */}
              <div className="rounded-lg border border-gray-100 bg-white p-6">
                <h2 className="text-base font-bold text-[#1B3A6B] mb-4">What I Can Help With</h2>
                <div className="flex flex-wrap gap-2">
                  {mentor.help_tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center rounded-md border border-gray-200 px-3 py-1 text-sm text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Connect CTA */}
              <div className="rounded-lg border border-gray-100 bg-white p-6">
                <h2 className="text-base font-bold text-[#1B3A6B] mb-1">
                  Connect with {mentor.name.split(' ').slice(-1)[0]}
                </h2>
                <p className="text-sm text-gray-500 mb-5">
                  Request personalised guidance from {mentor.name} on your SSB preparation.
                </p>
                <RequestSessionButton mentorName={mentor.name} />
              </div>
            </div>

            {/* ── Sidebar ── */}
            <div className="lg:col-span-1 flex flex-col gap-6">

              {/* Quick facts */}
              <div className="rounded-lg border border-gray-100 bg-white p-5" style={{ borderTop: '2px solid #1B3A6B' }}>
                <h3 className="text-sm font-bold text-[#1B3A6B] mb-4">
                  About {mentor.name.split(' ')[mentor.name.split(' ').length - 1]}
                </h3>
                <dl className="flex flex-col gap-3">
                  {[
                    { term: 'Board Cleared', value: mentor.board_cleared },
                    { term: 'Service', value: mentor.service },
                    { term: 'Entry Type', value: mentor.entry_type },
                    { term: 'Year', value: String(mentor.year_cleared) },
                    { term: 'Mentor Type', value: isAmbassador ? 'Ambassador' : isVeteran ? 'Verified Veteran' : 'Recommended Candidate' },
                    { term: 'Status', value: mentor.is_verified ? 'Verified' : 'Pending' },
                  ].map(({ term, value }) => (
                    <div key={term} className="flex justify-between items-start gap-2">
                      <dt className="text-xs text-gray-400 shrink-0">{term}</dt>
                      <dd className="text-xs font-medium text-[#1B3A6B] text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Mentor flow info for recommended candidates */}
              {!isVeteran && (
                <div className="rounded-lg border border-gray-100 bg-white p-5">
                  <h3 className="text-sm font-bold text-[#1B3A6B] mb-3">Mentor Credentials</h3>
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                      <span className="text-xs text-gray-600">SSB recommended candidate</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {successStory ? (
                        <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-gray-300 shrink-0" />
                      )}
                      <span className="text-xs text-gray-600">Posted selection story</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {mentorArticles.length >= 2 ? (
                        <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-gray-300 shrink-0" />
                      )}
                      <span className="text-xs text-gray-600">
                        Written {mentorArticles.length} article{mentorArticles.length !== 1 ? 's' : ''}
                        {mentorArticles.length < 2 ? ' (2 required)' : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {mentor.is_verified ? (
                        <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-gray-300 shrink-0" />
                      )}
                      <span className="text-xs text-gray-600">Platform verified</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Other mentors from same board */}
              {relatedMentors.length > 0 && (
                <div className="rounded-lg border border-gray-100 bg-white p-5">
                  <h3 className="text-sm font-bold text-[#1B3A6B] mb-4">Also from {mentor.board_cleared}</h3>
                  <div className="flex flex-col gap-3">
                    {relatedMentors.slice(0, 3).map((m) => (
                      <div key={m.id} className="flex items-center gap-3 rounded-lg border border-gray-100 p-3 hover:border-gray-200 transition-colors">
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                          style={{ backgroundColor: '#1B3A6B', color: '#1B3A6B' }}
                        >
                          {getInitials(m.name)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#1B3A6B] truncate">{m.name}</p>
                          <p className="text-xs text-gray-400">{m.entry_type}</p>
                        </div>
                        <Link href={`/mentors/${m.id}`} className="shrink-0 text-xs text-gray-500 hover:text-[#1B3A6B] transition-colors">
                          View →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upcoming session */}
              {featuredSession && (
                <div className="rounded-lg border border-gray-100 bg-white p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-[#1B3A6B]">Weekend Session</h3>
                    <span className="rounded text-xs font-medium px-2 py-0.5" style={{ backgroundColor: '#1B3A6B1A', color: '#8B6914' }}>
                      Upcoming
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#1B3A6B] leading-snug mb-1">{featuredSession.title}</p>
                  <p className="text-xs text-gray-500 mb-1">{featuredSession.speaker_name}</p>
                  <p className="text-xs text-gray-400 mb-4">
                    {formatSessionDate(featuredSession.scheduled_at)}&nbsp;&middot;&nbsp;{formatSessionTime(featuredSession.scheduled_at)}
                  </p>
                  <Link
                    href="/sessions"
                    className="inline-flex w-full items-center justify-center rounded-lg py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: '#1B3A6B' }}
                  >
                    Register Free →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
