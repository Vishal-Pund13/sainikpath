import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, FileText, Users, BookOpen, Star } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Become a Mentor | SainikPath',
  description:
    'Share your SSB journey and guide the next generation of defence aspirants. Open to recommended candidates, veterans, and academy alumni.',
}

const eligibilityItems = [
  {
    title: 'SSB Recommended & Awaiting Joining',
    desc: 'You have cleared the SSB and are waiting to join your academy. While you wait, your knowledge is invaluable.',
    badge: 'SSB Recommended',
    badgeStyle: { backgroundColor: '#F5F2EC', color: '#1B3A6B', border: '1px solid #C9A84C' },
  },
  {
    title: 'Medically Discharged from Service',
    desc: 'You cleared the SSB and may have even begun your journey — your experience and insight are rare and deeply valuable.',
    badge: 'Medically Discharged',
    badgeStyle: { backgroundColor: '#F5F2EC', color: '#1B3A6B', border: '1px solid #C9A84C' },
  },
  {
    title: 'Left Academy During Training (Medical)',
    desc: 'You know the inside. Your perspective on academy life, the SSB process, and what it truly requires cannot be replicated.',
    badge: 'Academy Alumnus',
    badgeStyle: { backgroundColor: '#F5F2EC', color: '#1B3A6B', border: '1px solid #C9A84C' },
  },
  {
    title: 'Retired Veterans & Former Officers',
    desc: 'Decades of service, leadership, and institutional knowledge — you have seen what makes officers excel.',
    badge: 'Verified Veteran',
    badgeStyle: { backgroundColor: '#1B3A6B', color: '#F5F2EC', border: 'none' },
  },
]

const steps = [
  {
    icon: FileText,
    step: '01',
    title: 'Post Your Success Story',
    desc: 'Write your genuine selection journey — the attempts, the failures, the insights, the moment you got recommended. No polishing required.',
  },
  {
    icon: BookOpen,
    step: '02',
    title: 'Write 2–3 Articles',
    desc: 'Share what you know — current affairs strategies, GTO techniques, psychology tips, PI preparation. Your personal notes and hand-drawn maps are welcome.',
  },
  {
    icon: Star,
    step: '03',
    title: 'Get Listed in the Mentor Directory',
    desc: 'After your story and articles are verified, your profile goes live. Aspirants preparing for your exact board can now find you.',
  },
  {
    icon: Users,
    step: '04',
    title: 'Aspirants Connect With You',
    desc: 'Candidates who are targeting your board — or need your specific expertise — reach out directly. You guide them at your own pace.',
  },
]

export default function BecomeAMentorPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F5F2EC' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ backgroundColor: '#1B3A6B' }} className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: '#C9A84C' }}>
            Mentor Programme
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight max-w-2xl">
            You&apos;ve been through it.
            <br />
            <span style={{ color: '#C9A84C' }}>Help others get through it.</span>
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-lg" style={{ color: 'rgba(245,242,236,0.75)' }}>
            SainikPath exists because the most useful guidance comes from people who have
            genuinely lived the journey — not from coaching institutes.
          </p>
        </div>
      </section>

      {/* Who can become a mentor */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#C9A84C' }}>
            Eligibility
          </span>
          <h2 className="mt-3 text-3xl font-black mb-10" style={{ color: '#1B3A6B' }}>
            Who can become a mentor?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {eligibilityItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-6"
                style={{ border: '1px solid rgba(27,58,107,0.12)', backgroundColor: '#F5F2EC' }}
              >
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide mb-4"
                  style={item.badgeStyle}
                >
                  {item.badge}
                </span>
                <h3 className="text-base font-bold mb-2" style={{ color: '#1B3A6B' }}>{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div
            className="mt-8 rounded-xl p-4 flex gap-3"
            style={{ borderLeft: '4px solid #C9A84C', backgroundColor: '#F5F2EC' }}
          >
            <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" style={{ color: '#C9A84C' }} />
            <p className="text-sm leading-relaxed" style={{ color: '#1B3A6B' }}>
              <strong className="font-semibold">Important:</strong> We do not use the word
              &ldquo;Officer&rdquo; for SSB-recommended candidates who have not yet been commissioned.
              You are a civilian mentor — and that is precisely what makes your guidance so authentic.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* How it works */}
      <section className="py-20" style={{ backgroundColor: '#F5F2EC' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#C9A84C' }}>
            The Process
          </span>
          <h2 className="mt-3 text-3xl font-black mb-12" style={{ color: '#1B3A6B' }}>
            Four steps to becoming a mentor
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="flex gap-5">
                <div className="flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: '#1B3A6B' }}
                  >
                    <Icon className="h-5 w-5 text-white" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold mb-1" style={{ color: '#C9A84C' }}>{step}</div>
                  <h3 className="text-base font-bold mb-2" style={{ color: '#1B3A6B' }}>{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* What mentors write */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#C9A84C' }}>
            Your Articles
          </span>
          <h2 className="mt-3 text-3xl font-black mb-4" style={{ color: '#1B3A6B' }}>
            We publish your actual study material
          </h2>
          <p className="text-gray-500 mb-10 max-w-xl">
            Our article format supports handwritten notes, hand-drawn maps, and personal sketches
            — not just text. Your authentic study material is what aspirants actually need.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Handwritten Notes & Maps',
                desc: 'Upload photos of your actual study notes, GTO scenario maps, or PPDT sketches — displayed in a framed, organic format.',
              },
              {
                title: 'Personal Strategies',
                desc: 'Your 30-day current affairs plan, your PI preparation approach, your WAT/TAT technique — in your own voice.',
              },
              {
                title: 'Honest Failure Accounts',
                desc: 'What went wrong on your first attempt. What you changed. What you wish someone had told you before you walked in.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-5"
                style={{ border: '1px solid rgba(27,58,107,0.12)', backgroundColor: '#F5F2EC' }}
              >
                <h3 className="text-sm font-bold mb-2" style={{ color: '#1B3A6B' }}>{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#0F2347' }} className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to share your story?
          </h2>
          <p className="text-lg max-w-md mx-auto mb-10" style={{ color: 'rgba(245,242,236,0.6)' }}>
            The next person standing at that gate could be guided by your experience.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/signup?role=mentor"
              className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-bold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
            >
              Share Your Story
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/success-stories"
              className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              style={{ border: '1px solid rgba(255,255,255,0.25)' }}
            >
              Read Mentor Stories
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
