'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

interface RequestSessionButtonProps {
  mentorName: string
}

export default function RequestSessionButton({ mentorName }: RequestSessionButtonProps) {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return

    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.from('waitlist').insert([
        {
          email: email.trim().toLowerCase(),
          source: 'mentor_connect',
          mentor_name: mentorName,
        },
      ])

      if (error) throw error

      setSubmitted(true)
      toast.success('You\'re on the waitlist!', {
        description: `We'll notify you when mentor sessions go live.`,
      })
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleOpenChange(v: boolean) {
    setOpen(v)
    if (!v) {
      // Reset state when closed
      setTimeout(() => {
        setEmail('')
        setSubmitted(false)
      }, 300)
    }
  }

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="w-full font-semibold text-[#1B3A6B]"
        style={{ backgroundColor: '#1B3A6B' }}
        size="lg"
      >
        Request a Session
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1B3A6B]">
              Request a Session with {mentorName}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              This feature is coming soon. Join the waitlist to be notified when mentor
              sessions go live.
            </DialogDescription>
          </DialogHeader>

          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full text-2xl"
                style={{ backgroundColor: '#1B3A6B1A' }}
              >
                ✓
              </div>
              <p className="font-semibold text-[#1B3A6B]">You&apos;re on the list!</p>
              <p className="text-sm text-gray-500">
                We&apos;ll email you as soon as mentor sessions are available.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setOpen(false)}
                className="mt-2"
              >
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="waitlist-email" className="text-sm font-medium text-[#1B3A6B]">
                  Your email address
                </Label>
                <Input
                  id="waitlist-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-gray-300 focus-visible:ring-[#1B3A6B]"
                />
              </div>
              <Button
                type="submit"
                disabled={loading || !email.trim()}
                className="font-semibold text-[#1B3A6B]"
                style={{ backgroundColor: '#1B3A6B' }}
              >
                {loading ? 'Joining...' : 'Join Waitlist'}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
