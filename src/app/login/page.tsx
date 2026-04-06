import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield } from 'lucide-react'
import LoginForm from '@/components/LoginForm'

export const metadata: Metadata = {
  title: 'Login | SainikPath',
  description: 'Sign in to your SainikPath account to access mentors, sessions, and more.',
}

export default function LoginPage() {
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
            Learn from those<br />who cleared it.
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
            Connect with recommended candidates from your exact SSB board.
          </p>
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

          <h1 className="text-2xl font-bold text-[#1B3A6B] mb-1">Welcome back</h1>
          <p className="text-sm text-gray-500 mb-8">Sign in to your account to continue.</p>

          <LoginForm />

          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{' '}
            <Link
              href="/signup"
              className="font-semibold text-[#1B3A6B] hover:text-[#1B3A6B] transition-colors"
            >
              Sign up →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
