import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, CheckCircle } from 'lucide-react'
import { Suspense } from 'react'
import SignupForm from '@/components/SignupForm'

export const metadata: Metadata = {
  title: 'Join SainikPath | Sign Up',
  description:
    'Create your free SainikPath account as an aspirant or recommended candidate. Get board-specific SSB guidance.',
}

export default function SignupPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — navy, hidden on mobile */}
      <div className="hidden md:flex md:w-1/2 bg-[#1B3A6B] flex-col justify-between px-12 py-14">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <Shield className="h-6 w-6 text-[#1B3A6B]" strokeWidth={2} />
          <span className="text-white font-bold text-lg tracking-tight">SainikPath</span>
        </div>

        {/* Quote block */}
        <div>
          <h2 className="text-3xl font-bold text-white leading-snug mb-3">
            Join the<br />community.
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed max-w-xs mb-8">
            India&apos;s first board-specific SSB mentorship platform — connecting aspirants with those who cleared it.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-col gap-3">
            {[
              'Board-matched mentor recommendations',
              'Free live sessions every weekend',
              'Guides written by recommended candidates',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <CheckCircle className="h-4 w-4 text-[#1B3A6B] flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer tag */}
        <p className="text-gray-500 text-xs tracking-wide">
          Knowledge · Community · Service
        </p>
      </div>

      {/* Right panel — white, full height */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center px-8 py-14">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 md:hidden">
            <Shield className="h-5 w-5 text-[#1B3A6B]" strokeWidth={2} />
            <span className="text-[#1B3A6B] font-bold text-base">SainikPath</span>
          </div>

          <h1 className="text-2xl font-bold text-[#1B3A6B] mb-1">Create your account</h1>
          <p className="text-sm text-gray-500 mb-8">
            Free forever — no credit card required.
          </p>

          {/* SignupForm reads searchParams so wrap in Suspense */}
          <Suspense fallback={<div className="text-sm text-gray-400">Loading…</div>}>
            <SignupForm />
          </Suspense>

          {/* Switch to login */}
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-semibold text-[#1B3A6B] hover:text-[#1B3A6B] transition-colors"
            >
              Login →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
