import type { Metadata } from 'next'
import Link from 'next/link'
import { AlertCircle, Users, BookOpen, FileText, UserCheck, Star } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About | SainikPath',
  description:
    'SainikPath is a community platform for Indian Armed Forces aspirants — connecting them with people who\'ve been through the SSB process.',
}

const PROBLEM_CARDS = [
  {
    num: '01',
    icon: AlertCircle,
    title: 'Generic Advice',
    description:
      'Most SSB preparation resources give generic tips. But every board has its own culture, patterns, and preferences.',
  },
  {
    num: '02',
    icon: Users,
    title: 'No Authentic Connections',
    description:
      'There was no way to find and connect with someone who\'d actually cleared your specific board and was willing to share their real experience.',
  },
  {
    num: '03',
    icon: BookOpen,
    title: 'Scattered Information',
    description:
      'Valuable experiences from recommended candidates, medical dischargees, and academy veterans never reached aspirants who needed them.',
  },
]

const MENTOR_FLOW = [
  {
    step: '01',
    icon: Star,
    title: 'Get Recommended or Complete Service',
    desc: 'A candidate clears SSB and gets recommended, or completes a period of service (medically discharged, left academy, or retired).',
  },
  {
    step: '02',
    icon: FileText,
    title: 'Post a Success Story',
    desc: 'The mentor shares their honest selection journey — the attempts, the failures, the turning point, and what finally worked.',
  },
  {
    step: '03',
    icon: BookOpen,
    title: 'Write 2–3 Articles',
    desc: 'They contribute to the Knowledge Hub — writing about SSB tips, GTO tasks, psychology tests, current affairs, or defence topics they know well.',
  },
  {
    step: '04',
    icon: UserCheck,
    title: 'Get Listed as a Mentor',
    desc: 'Once they\'ve shared their story and articles, they appear in the Mentor Directory where aspirants can find and reach out to them.',
  },
  {
    step: '05',
    icon: Users,
    title: 'Aspirants Connect & Get Guidance',
    desc: 'Aspirants read their story, browse their articles, and request a one-on-one mentorship session — authentic peer guidance, not coaching.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F5F2EC' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ backgroundColor: '#1B3A6B' }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: 'rgba(255,243,213,0.7)' }}
          >
            Our Mission
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl">
            Built for aspirants,
            <br />
            by people who&apos;ve been there.
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
            SainikPath is a community platform for Indian Armed Forces aspirants — connecting
            them with recommended candidates, medical dischargees, academy veterans, and retired
            officers who&apos;ve actually lived the process.
          </p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: '#0F2347' }}>
            The Problem We&apos;re Solving
          </h2>
          <p className="text-gray-500 mb-10 max-w-xl text-sm">
            SSB aspirants face a unique set of challenges that no existing platform adequately addresses.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROBLEM_CARDS.map(({ num, icon: Icon, title, description }) => (
              <div
                key={title}
                className="relative rounded-lg bg-white p-6 overflow-hidden"
                style={{ border: '1px solid rgba(77,105,70,0.15)' }}
              >
                {/* Faint large number */}
                <span
                  className="absolute top-4 left-5 text-5xl font-black leading-none select-none pointer-events-none"
                  style={{ color: '#1B3A6B', opacity: 0.1 }}
                >
                  {num}
                </span>

                {/* Icon bottom-right */}
                <div className="flex justify-end mb-8">
                  <Icon className="h-4 w-4 text-gray-300" strokeWidth={1.5} />
                </div>

                <h3 className="text-base font-bold mb-2" style={{ color: '#0F2347' }}>{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Quote Section */}
      <section className="border-t" style={{ backgroundColor: '#F5F2EC', borderColor: 'rgba(77,105,70,0.12)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-8"
            style={{ color: '#1B3A6B' }}
          >
            Our Belief
          </p>
          <blockquote className="text-2xl md:text-3xl font-bold leading-snug" style={{ color: '#0F2347' }}>
            &ldquo;Every serious aspirant deserves board-specific guidance from someone who has
            actually been there.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Mentor Flow — How It Works */}
      <section className="bg-white" style={{ borderTop: '1px solid rgba(77,105,70,0.12)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#1B3A6B' }}>
            How SainikPath Works
          </h2>
          <p className="text-2xl font-bold mb-12" style={{ color: '#0F2347' }}>
            The mentor flow — from experience to guidance
          </p>

          <div className="relative">
            {/* Connecting line on desktop */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-px" style={{ backgroundColor: 'rgba(77,105,70,0.15)' }} />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {MENTOR_FLOW.map(({ step, icon: Icon, title, desc }) => (
                <div key={step} className="flex flex-col gap-3">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                    style={{ backgroundColor: '#1B3A6B' }}
                  >
                    <Icon className="h-7 w-7 text-white" strokeWidth={1.5} />
                  </div>
                  <span
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: '#1B3A6B' }}
                  >
                    Step {step}
                  </span>
                  <h3 className="text-sm font-bold" style={{ color: '#0F2347' }}>{title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Join as Mentor CTA */}
      <section style={{ backgroundColor: '#0F2347' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: 'rgba(255,243,213,0.6)' }}
          >
            Give Back
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 max-w-xl">
            Are you a Recommended Candidate, Veteran, or Medical Discharge?
          </h2>
          <p className="text-sm max-w-xl leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Your experience is invaluable to the next generation. Share your story, write articles,
            and become a mentor on SainikPath.
          </p>
          <Link
            href="/signup?role=mentor"
            className="inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#F5F2EC', color: '#0F2347' }}
          >
            Apply to Be a Mentor
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
