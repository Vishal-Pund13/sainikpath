'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { createClient } from '@/lib/supabase/client'

interface ComingSoonModalProps {
  isOpen: boolean
  onClose: () => void
  featureName: string
  description?: string
}

type SubmitState = 'idle' | 'loading' | 'success' | 'error'

export default function ComingSoonModal({
  isOpen,
  onClose,
  featureName,
  description,
}: ComingSoonModalProps) {
  const [email, setEmail] = useState('')
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function validateEmail(val: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  }

  async function handleJoinWaitlist(e: React.FormEvent) {
    e.preventDefault()

    if (!validateEmail(email)) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    setErrorMsg('')
    setSubmitState('loading')

    try {
      const supabase = createClient()
      const { error } = await supabase.from('waitlist').insert({
        email,
        feature: featureName,
        joined_at: new Date().toISOString(),
      })

      if (error) {
        // Treat duplicate as success so users aren't confused
        if (error.code === '23505') {
          setSubmitState('success')
        } else {
          throw error
        }
      } else {
        setSubmitState('success')
      }
    } catch {
      setSubmitState('error')
      setErrorMsg('Something went wrong. Please try again.')
    }
  }

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose()
      // Reset after dialog animates out
      setTimeout(() => {
        setEmail('')
        setSubmitState('idle')
        setErrorMsg('')
      }, 300)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-md" showCloseButton={false}>
        {/* Navy header */}
        <div
          className="flex flex-col gap-1 px-6 py-5"
          style={{ backgroundColor: '#1B3A6B' }}
        >
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: '#1B3A6B' }}
          >
            Coming Soon
          </span>
          <DialogTitle className="text-xl font-bold text-white">
            {featureName}
          </DialogTitle>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-5 px-6 py-5">
          {description && (
            <DialogDescription className="text-sm leading-relaxed text-gray-600">
              {description}
            </DialogDescription>
          )}

          {submitState === 'success' ? (
            <div className="flex items-start gap-3 rounded-lg bg-green-50 p-4">
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <p className="text-sm font-semibold text-green-800">You&apos;re on the list!</p>
                <p className="mt-0.5 text-xs text-green-700">
                  We&apos;ll notify <span className="font-medium">{email}</span> as soon as{' '}
                  {featureName} launches.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleJoinWaitlist} className="flex flex-col gap-3">
              <p className="text-sm font-medium text-gray-700">
                Join the waitlist to get early access
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errorMsg) setErrorMsg('')
                  }}
                  className="flex-1"
                  disabled={submitState === 'loading'}
                />
                <Button
                  type="submit"
                  className="shrink-0 font-semibold text-white"
                  style={{ backgroundColor: '#1B3A6B' }}
                  disabled={submitState === 'loading'}
                >
                  {submitState === 'loading' ? 'Joining…' : 'Join Waitlist'}
                </Button>
              </div>

              {errorMsg && (
                <p className="text-xs text-red-500">{errorMsg}</p>
              )}

              {submitState === 'error' && !errorMsg && (
                <p className="text-xs text-red-500">Something went wrong. Please try again.</p>
              )}
            </form>
          )}

          {/* Close button */}
          <div className="flex justify-end border-t border-gray-100 pt-3">
            <Button variant="outline" size="sm" onClick={onClose}>
              {submitState === 'success' ? 'Done' : 'Close'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
