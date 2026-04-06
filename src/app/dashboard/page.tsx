export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { SEED_MENTORS, SEED_ARTICLES, SEED_SESSIONS } from '@/lib/data/seed'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Badge } from '@/components/ui/badge'
import {
  BookOpen,
  Calendar,
  Users,
  CheckCircle,
  Clock,
  ArrowRight,
  Star,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Dashboard | SainikPath',
  description: 'Your SainikPath dashboard — mentors, sessions, and articles tailored for you.',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const role = profile?.role ?? user.user_metadata?.role ?? 'aspirant'
  const firstName = (profile?.full_name ?? user.user_metadata?.full_name ?? 'Aspirant').split(' ')[0]
  const userBoard = profile?.ssb_board ?? null

  // Get recommended mentors (same board if available, else first 3)
  const recommendedMentors = userBoard
    ? SEED_MENTORS.filter((m) => m.board_cleared === userBoard).slice(0, 3)
    : SEED_MENTORS.slice(0, 3)

  const recentArticles = SEED_ARTICLES.slice(0, 3)
  const upcomingSessions = SEED_SESSIONS.filter((s) => s.is_upcoming).slice(0, 2)

  if (role === 'mentor') {
    return <MentorDashboard firstName={firstName} profile={profile} />
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 py-10">
        <div className="max-w-6xl mx-auto px-4 space-y-10">

          {/* Welcome header — clean white */}
          <div>
            <h1 className="text-2xl font-bold text-[#1B3A6B]">Hello, {firstName}</h1>
            {userBoard && (
              <p className="text-sm text-[#1B3A6B] font-medium mt-0.5">{userBoard}</p>
            )}
            {!userBoard && (
              <div className="mt-3 inline-flex items-center gap-2 text-sm text-[#1B3A6B]">
                <Star className="h-4 w-4 flex-shrink-0" />
                <span>
                  Complete your profile to get board-specific mentors —{' '}
                  <Link href="/signup" className="underline font-medium">
                    Set up →
                  </Link>
                </span>
              </div>
            )}
            <div className="mt-4 border-b border-gray-100" />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Articles Read', value: '0', icon: BookOpen },
              { label: 'Sessions Attended', value: '0', icon: Calendar },
              { label: 'Mentors Saved', value: '0', icon: Users },
              { label: 'Days on Platform', value: '1', icon: CheckCircle },
            ].map((stat) => (
              <div key={stat.label} className="border border-gray-100 rounded-lg p-5">
                <div className="text-2xl font-bold text-[#1B3A6B] mb-1">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Recommended Mentors */}
          <section>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
              <h2 className="text-lg font-semibold text-[#1B3A6B]">
                {userBoard ? `Mentors from ${userBoard}` : 'Recommended Mentors'}
              </h2>
              <Link href="/mentors" className="text-sm text-[#1B3A6B] hover:underline font-medium flex items-center gap-1">
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              {recommendedMentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="flex items-center gap-4 border border-gray-100 rounded-lg px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-[#1B3A6B] flex items-center justify-center text-[#1B3A6B] font-bold text-xs flex-shrink-0">
                    {mentor.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[#1B3A6B] text-sm truncate">{mentor.name}</div>
                    <div className="text-xs text-gray-500 truncate">{mentor.board_cleared}</div>
                  </div>
                  {/* Action */}
                  <Link
                    href={`/mentors/${mentor.id}`}
                    className="text-xs font-medium text-[#1B3A6B] hover:underline flex-shrink-0"
                  >
                    View Profile
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Sessions */}
          <section>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
              <h2 className="text-lg font-semibold text-[#1B3A6B]">Upcoming Sessions</h2>
              <Link href="/sessions" className="text-sm text-[#1B3A6B] hover:underline font-medium flex items-center gap-1">
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="border border-gray-100 rounded-lg p-4">
                  <Badge className="bg-[#1B3A6B]/10 text-[#1B3A6B] border-[#1B3A6B]/20 mb-2 text-xs">
                    {session.topic}
                  </Badge>
                  <h3 className="font-semibold text-[#1B3A6B] text-sm leading-snug mb-1">
                    {session.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                    <Clock className="h-3 w-3 flex-shrink-0" />
                    {new Date(session.scheduled_at).toLocaleDateString('en-IN', {
                      weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
                    })}
                  </div>
                  <Link
                    href="/sessions"
                    className="text-xs font-semibold text-[#1B3A6B] hover:text-[#1B3A6B] transition-colors"
                  >
                    Register →
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Articles */}
          <section>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
              <h2 className="text-lg font-semibold text-[#1B3A6B]">From the Knowledge Hub</h2>
              <Link href="/knowledge" className="text-sm text-[#1B3A6B] hover:underline font-medium flex items-center gap-1">
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="flex flex-col">
              {recentArticles.map((article, i) => (
                <Link
                  key={article.id}
                  href={`/knowledge/${article.slug}`}
                  className={`flex items-center gap-4 py-3 hover:bg-gray-50 transition-colors group ${
                    i < recentArticles.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[#1B3A6B] group-hover:text-[#1B3A6B] transition-colors truncate">
                      {article.title}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-400">{article.category}</span>
                      <span className="text-gray-200">·</span>
                      <span className="text-xs text-gray-400">{article.read_time}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-[#1B3A6B] transition-colors flex-shrink-0" />
                </Link>
              ))}
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  )
}

// ─── Mentor Dashboard ─────────────────────────────────────────────────────────

function MentorDashboard({ firstName, profile }: { firstName: string; profile: Record<string, unknown> | null }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 py-10">
        <div className="max-w-6xl mx-auto px-4 space-y-6">

          {/* Clean white header */}
          <div>
            <h1 className="text-2xl font-bold text-[#1B3A6B]">Hello, {firstName}</h1>
            <p className="text-sm text-gray-500 mt-0.5">Mentor Dashboard</p>
            <div className="mt-4 border-b border-gray-100" />
          </div>

          {/* Profile under review */}
          <div className="border border-amber-200 bg-amber-50/50 rounded-lg p-5 flex gap-4">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-900 text-sm">Your profile is under review</h3>
              <p className="text-sm text-amber-700 mt-1 leading-relaxed">
                We manually verify all mentor profiles to ensure aspirants receive guidance from genuine recommended candidates. You&apos;ll be notified via email once verified — typically within 48 hours.
              </p>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="border border-gray-100 rounded-lg p-5">
            <h2 className="text-lg font-semibold text-[#1B3A6B] border-b border-gray-100 pb-2 mb-4">
              Profile Completion
            </h2>
            <div className="space-y-3">
              {[
                { label: 'Account Created', done: true },
                { label: 'Board & Service Added', done: !!profile?.ssb_board },
                { label: 'Bio Written', done: false, hint: 'Coming with profile editing' },
                { label: 'Identity Verified', done: false, hint: 'Manual review in progress' },
                { label: 'Profile Live', done: false, hint: 'Will go live after verification' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-green-50' : 'bg-gray-50'}`}>
                    {item.done ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-gray-300" />
                    )}
                  </div>
                  <span className={`text-sm ${item.done ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                    {item.label}
                    {item.hint && <span className="text-xs text-gray-400 ml-2">({item.hint})</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* What's Next */}
          <div className="border border-gray-100 rounded-lg p-5">
            <h2 className="text-lg font-semibold text-[#1B3A6B] border-b border-gray-100 pb-2 mb-4">
              What Happens Next
            </h2>
            <ol className="space-y-2 text-sm text-gray-600">
              <li className="flex gap-3">
                <span className="font-bold text-[#1B3A6B] flex-shrink-0">1.</span>
                Our team reviews your submission and verifies your recommendation.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-[#1B3A6B] flex-shrink-0">2.</span>
                You&apos;ll receive an email with a link to complete your full mentor profile.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-[#1B3A6B] flex-shrink-0">3.</span>
                Once live, aspirants preparing for your board can find and connect with you.
              </li>
            </ol>
          </div>

          {/* Browse platform */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/knowledge"
              className="border border-gray-100 rounded-lg p-5 hover:bg-gray-50 transition-colors block group"
            >
              <BookOpen className="h-5 w-5 text-[#1B3A6B] mb-2" />
              <h3 className="font-semibold text-[#1B3A6B] text-sm">Knowledge Hub</h3>
              <p className="text-xs text-gray-500 mt-1">Read articles while you wait for verification.</p>
            </Link>
            <Link
              href="/sessions"
              className="border border-gray-100 rounded-lg p-5 hover:bg-gray-50 transition-colors block group"
            >
              <Calendar className="h-5 w-5 text-[#1B3A6B] mb-2" />
              <h3 className="font-semibold text-[#1B3A6B] text-sm">Weekend Sessions</h3>
              <p className="text-xs text-gray-500 mt-1">Attend or speak at an upcoming session.</p>
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
