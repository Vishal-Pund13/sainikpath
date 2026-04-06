'use client'

import { useState } from 'react'
import { Calendar, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'

interface SessionCardProps {
  id: string
  title: string
  topic: string
  speaker_name: string
  speaker_credentials: string
  scheduled_at: string
  is_upcoming: boolean
  onRegister?: (email: string, sessionId: string) => void
}

function formatDateTime(dateStr: string): string {
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }) + ' · ' + d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  } catch {
    return dateStr
  }
}

type RegistrationState = 'idle' | 'capturing' | 'success'

export default function SessionCard({
  id,
  title,
  topic,
  speaker_name,
  speaker_credentials,
  scheduled_at,
  is_upcoming,
  onRegister,
}: SessionCardProps) {
  const [state, setState] = useState<RegistrationState>('idle')
  const [email, setEmail] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  function validateEmail(val: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setEmailError('')
    setSubmittedEmail(email)
    onRegister?.(email, id)
    setState('success')
  }

  function handleWatchRecording() {
    toast('Coming Soon', {
      description: 'Session recordings will be available soon. Stay tuned!',
    })
  }

  return (
    <div
      className="flex flex-col gap-5 rounded-lg bg-white p-6 transition-all hover:shadow-md"
      style={{ border: '1px solid rgba(77,105,70,0.15)', borderTopWidth: 2, borderTopColor: '#1B3A6B' }}
    >
      {/* Topic */}
      <span
        className="text-[10px] font-bold uppercase tracking-widest"
        style={{ color: '#1B3A6B' }}
      >
        {topic}
      </span>

      {/* Title */}
      <h3 className="text-lg font-bold leading-snug" style={{ color: '#0F2347' }}>{title}</h3>

      {/* Speaker */}
      <div className="pl-3" style={{ borderLeft: '2px solid rgba(77,105,70,0.2)' }}>
        <p className="text-sm font-semibold" style={{ color: '#0F2347' }}>{speaker_name}</p>
        <p className="text-xs text-gray-400 mt-0.5">{speaker_credentials}</p>
      </div>

      {/* Date / time */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color: '#1B3A6B' }} />
        <span>{formatDateTime(scheduled_at)}</span>
      </div>

      {/* CTA */}
      <div className="pt-1">
        {is_upcoming ? (
          <>
            {state === 'idle' && (
              <button
                className="w-full inline-flex items-center justify-center rounded-md h-9 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#1B3A6B' }}
                onClick={() => setState('capturing')}
              >
                Register Free
              </button>
            )}

            {state === 'capturing' && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <p className="text-xs text-gray-500">Enter your email to reserve a spot:</p>
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (emailError) setEmailError('')
                    }}
                    className="flex-1 text-sm"
                    style={{ borderColor: 'rgba(77,105,70,0.3)' }}
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="shrink-0 inline-flex items-center justify-center rounded-md px-3 h-9 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: '#1B3A6B' }}
                  >
                    Confirm
                  </button>
                </div>
                {emailError && <p className="text-xs text-red-500">{emailError}</p>}
              </form>
            )}

            {state === 'success' && (
              <div className="flex items-start gap-2 rounded-lg p-3" style={{ backgroundColor: '#F5F2EC', border: '1px solid rgba(77,105,70,0.2)' }}>
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: '#1B3A6B' }} />
                <p className="text-xs leading-relaxed" style={{ color: '#0F2347' }}>
                  You&apos;re registered! We&apos;ll send details to{' '}
                  <span className="font-semibold">{submittedEmail}</span>
                </p>
              </div>
            )}
          </>
        ) : (
          <button
            className="text-sm text-gray-400 underline underline-offset-4 hover:text-gray-600 transition-colors"
            onClick={handleWatchRecording}
          >
            Watch Recording →
          </button>
        )}
      </div>
    </div>
  )
}
