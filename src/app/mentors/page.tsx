import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Info } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MentorFilter from '@/components/MentorFilter'
import { SEED_MENTORS, SSB_BOARDS, SERVICES, ENTRY_TYPES } from '@/lib/data/seed'

export const metadata: Metadata = {
  title: 'Mentor Directory | SainikPath',
  description:
    'Connect with verified veterans and SSB-recommended candidates who cleared the exact board you are preparing for. Board-specific guidance from people who have been there.',
}

const BOARD_GROUPS = [
  {
    force: '🪖 Indian Army',
    dot: '#16a34a',
    summary: 'Army — 10+ boards',
    centres: [
      { name: 'Selection Centre East (SCE) — Allahabad / Prayagraj', boards: ['11 SSB', '14 SSB', '18 SSB', '19 SSB', '34 SSB'] },
      { name: 'Selection Centre Central (SCC) — Bhopal', boards: ['20 SSB', '21 SSB', '22 SSB'] },
      { name: 'Selection Centre South (SCS) — Bangalore', boards: ['17 SSB', '24 SSB'] },
      { name: 'Selection Centre North (SCN) — Kapurthala, Punjab', boards: ['31 SSB', '32 SSB'] },
    ],
  },
  {
    force: '⚓ Indian Navy',
    dot: '#2563eb',
    summary: 'Navy — 5 boards',
    centres: [
      {
        name: 'Navy Selection Boards',
        boards: [
          '12 SSB — Bangalore (SCS)',
          '33 SSB — Bhopal (SCC)',
          'NSB — Coimbatore (INS Agrani)',
          'NSB — Visakhapatnam',
          'NSB — Kolkata',
        ],
      },
    ],
  },
  {
    force: '✈️ Indian Air Force',
    dot: '#0ea5e9',
    summary: 'Air Force — 5 boards',
    centres: [
      {
        name: 'Air Force Selection Boards (AFSB)',
        boards: [
          '1 AFSB — Dehradun',
          '2 AFSB — Mysore',
          '3 AFSB — Gandhinagar',
          '4 AFSB — Varanasi',
          '5 AFSB — Guwahati',
        ],
      },
    ],
  },
]

export default function MentorsPage() {
  const allMentors = SEED_MENTORS

  const veteranCount = SEED_MENTORS.filter((m) => m.mentor_category === 'veteran').length
  const recommendedCount = SEED_MENTORS.filter((m) => m.mentor_category === 'recommended').length
  const boardCount = new Set(SEED_MENTORS.map((m) => m.board_cleared)).size

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F5F2EC' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ backgroundColor: '#1B3A6B' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: '#C9A84C' }}>
            Mentor Directory
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-3xl">
            Find Someone Who Cleared Your Board.
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed" style={{ color: 'rgba(245,242,236,0.7)' }}>
            Our mentors aren&apos;t coaches — they&apos;re veterans and SSB-recommended candidates who&apos;ve
            cleared the exact board you&apos;re preparing for.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" style={{ color: 'rgba(245,242,236,0.65)' }}>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" style={{ color: '#C9A84C' }} />
              <span>{allMentors.length} verified mentors</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" style={{ color: '#C9A84C' }} />
              <span>{veteranCount} verified veterans</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" style={{ color: '#C9A84C' }} />
              <span>{recommendedCount} SSB-recommended</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" style={{ color: '#C9A84C' }} />
              <span>{boardCount} boards covered</span>
            </div>
          </div>
        </div>
      </section>

      {/* SSB Boards Reference */}
      <section className="bg-white border-b" style={{ borderColor: 'rgba(201,168,76,0.2)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] mb-6" style={{ color: '#C9A84C' }}>
            SSB Boards — All Forces
          </h2>

          {/* Summary bar */}
          <div className="flex flex-wrap gap-4 mb-6">
            {BOARD_GROUPS.map((g) => (
              <span
                key={g.force}
                className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: '#1B3A6B' }}
              >
                {g.summary}
              </span>
            ))}
          </div>

          {/* Board grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {BOARD_GROUPS.map((group) => (
              <div
                key={group.force}
                className="rounded-xl p-5"
                style={{ border: '1px solid rgba(27,58,107,0.12)', backgroundColor: '#F5F2EC' }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="h-3 w-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: group.dot }}
                  />
                  <h3 className="text-sm font-bold" style={{ color: '#1B3A6B' }}>{group.force}</h3>
                </div>
                {group.centres.map((centre) => (
                  <div key={centre.name} className="mb-3 last:mb-0">
                    <p className="text-[11px] font-semibold text-gray-500 mb-1.5">{centre.name}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {centre.boards.map((b) => (
                        <span
                          key={b}
                          className="rounded px-2 py-0.5 text-[11px] font-medium"
                          style={{ backgroundColor: 'white', color: '#1B3A6B', border: '1px solid rgba(27,58,107,0.2)' }}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Important callout */}
          <div
            className="flex gap-3 rounded-xl p-4"
            style={{ borderLeft: '4px solid #C9A84C', backgroundColor: '#F5F2EC' }}
          >
            <Info className="h-5 w-5 shrink-0 mt-0.5" style={{ color: '#C9A84C' }} />
            <div className="text-sm leading-relaxed" style={{ color: '#1B3A6B' }}>
              <strong className="font-semibold">Your SSB centre is allotted — you do not choose it.</strong>{' '}
              Dates may be available for selection, but the centre is assigned by the UPSC/services.{' '}
              There is no &quot;easy&quot; or &quot;tough&quot; board. This is a myth.
            </div>
          </div>
        </div>
      </section>

      {/* Legend */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2">
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span className="font-medium" style={{ color: '#1B3A6B' }}>Mentor categories:</span>
            <div className="flex items-center gap-1.5">
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                style={{ backgroundColor: '#1B3A6B' }}
              >
                ★ Verified Veteran
              </span>
              <span>Retired officers / veterans</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                style={{ backgroundColor: '#F5F2EC', color: '#1B3A6B', border: '1px solid #C9A84C' }}
              >
                SSB Recommended
              </span>
              <span>Cleared SSB, awaiting joining / medically discharged / academy alumnus</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400 italic">
            Note: The word &quot;Officer&quot; is not used for SSB-recommended candidates — they are civilians until commissioned.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MentorFilter mentors={allMentors} boards={SSB_BOARDS} services={SERVICES} entryTypes={ENTRY_TYPES} />
        </div>
      </section>

      {/* CTA bar */}
      <section style={{ backgroundColor: '#0F2347' }} className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-1" style={{ color: '#C9A84C' }}>
              Are you recommended / discharged / a veteran?
            </p>
            <p className="text-white font-semibold text-lg">Help the next generation find their footing.</p>
          </div>
          <Link
            href="/become-a-mentor"
            className="shrink-0 inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
          >
            Become a Mentor
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
