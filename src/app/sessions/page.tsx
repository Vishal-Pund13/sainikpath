import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SessionCard from '@/components/SessionCard'
import { SEED_SESSIONS } from '@/lib/data/seed'
import PastSessionCard from '@/components/PastSessionCard'

export const metadata: Metadata = {
  title: 'Weekend Sessions | SainikPath',
  description:
    'Join free live weekend sessions hosted by recommended candidates on every major SSB topic — PPDT, Psychology, GTO, Personal Interview, and more.',
}

const PAST_SESSIONS = [
  {
    id: 'past-1',
    title: 'GTO Masterclass — PGT, HGT & Command Task',
    speaker: 'Capt. Vikram Singh',
    date: 'March 22, 2025',
  },
  {
    id: 'past-2',
    title: 'Self Description & WAT — Psychology Test Secrets',
    speaker: 'Sub. Lt. Rohit Verma',
    date: 'March 15, 2025',
  },
]

export default function SessionsPage() {
  const upcomingSessions = SEED_SESSIONS.filter((s) => s.is_upcoming)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F5F2EC' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ backgroundColor: '#1B3A6B' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: 'rgba(255,243,213,0.7)' }}
          >
            Every Weekend
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Free Live Sessions.
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Led by recommended candidates. Completely free.
          </p>
        </div>
      </section>

      {/* Upcoming Sessions */}
      <section className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-xl font-bold mb-6" style={{ color: '#0F2347' }}>Upcoming Sessions</h2>

          {upcomingSessions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingSessions.map((session) => (
                <SessionCard
                  key={session.id}
                  id={session.id}
                  title={session.title}
                  topic={session.topic}
                  speaker_name={session.speaker_name}
                  speaker_credentials={session.speaker_credentials}
                  scheduled_at={session.scheduled_at}
                  is_upcoming={session.is_upcoming}
                />
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No upcoming sessions scheduled. Check back soon.</p>
          )}

          {/* Past Sessions */}
          <div className="mt-14">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">
              Past Sessions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PAST_SESSIONS.map((session) => (
                <PastSessionCard
                  key={session.id}
                  title={session.title}
                  speaker={session.speaker}
                  date={session.date}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
