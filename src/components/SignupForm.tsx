'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { SSB_BOARDS, SERVICES, ENTRY_TYPES } from '@/lib/data/seed'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type Role = 'aspirant' | 'mentor'

interface Step1Data {
  fullName: string
  email: string
  password: string
  role: Role
}

interface Step2Data {
  ssbBoard: string
  service: string
  entryType: string
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// ─── Shared input style ────────────────────────────────────────────────────────

function inputClass(hasError?: boolean) {
  return `h-10 w-full rounded-md border bg-white px-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors ${
    hasError
      ? 'border-red-400 focus:border-red-400'
      : 'border-gray-200 focus:border-[#1B3A6B]'
  }`
}

// ─── Step 1 ───────────────────────────────────────────────────────────────────

interface Step1Props {
  defaultRole: Role
  onSuccess: (data: Step1Data, userId: string) => void
}

function Step1({ defaultRole, onSuccess }: Step1Props) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>(defaultRole)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof Step1Data, string>>>({})

  function validate(): boolean {
    const errors: Partial<Record<keyof Step1Data, string>> = {}
    if (!fullName.trim()) errors.fullName = 'Full name is required.'
    if (!email.trim()) {
      errors.email = 'Email is required.'
    } else if (!validateEmail(email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (!password) {
      errors.password = 'Password is required.'
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!validate()) return

    setLoading(true)
    const supabase = createClient()
    const { data, error: authError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          role,
        },
      },
    })
    setLoading(false)

    if (authError) {
      setError(authError.message)
      return
    }

    const userId = data.user?.id
    if (!userId) {
      setError('Something went wrong. Please try again.')
      return
    }

    onSuccess({ fullName: fullName.trim(), email: email.trim(), password, role }, userId)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="fullName" className="text-sm font-medium text-[#1B3A6B]">
          Full Name
        </Label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          placeholder="Rahul Sharma"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value)
            if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: undefined }))
          }}
          className={inputClass(!!fieldErrors.fullName)}
        />
        {fieldErrors.fullName && <p className="text-xs text-red-500">{fieldErrors.fullName}</p>}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email" className="text-sm font-medium text-[#1B3A6B]">
          Email Address
        </Label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }))
          }}
          className={inputClass(!!fieldErrors.email)}
        />
        {fieldErrors.email && <p className="text-xs text-red-500">{fieldErrors.email}</p>}
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password" className="text-sm font-medium text-[#1B3A6B]">
          Password
        </Label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: undefined }))
          }}
          className={inputClass(!!fieldErrors.password)}
        />
        {fieldErrors.password && <p className="text-xs text-red-500">{fieldErrors.password}</p>}
        {!fieldErrors.password && (
          <p className="text-xs text-gray-400">Minimum 6 characters.</p>
        )}
      </div>

      {/* Role — two clickable cards */}
      <div className="flex flex-col gap-2">
        <Label className="text-sm font-medium text-[#1B3A6B]">I am joining as</Label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole('aspirant')}
            className={`rounded-lg border px-4 py-4 text-left transition-all ${
              role === 'aspirant'
                ? 'border-[#1B3A6B] bg-[#1B3A6B]/5'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className={`text-sm font-semibold mb-0.5 ${role === 'aspirant' ? 'text-[#1B3A6B]' : 'text-gray-700'}`}>
              Aspirant
            </div>
            <div className="text-xs text-gray-400 leading-snug">Preparing for SSB</div>
          </button>

          <button
            type="button"
            onClick={() => setRole('mentor')}
            className={`rounded-lg border px-4 py-4 text-left transition-all ${
              role === 'mentor'
                ? 'border-[#1B3A6B] bg-[#1B3A6B]/5'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className={`text-sm font-semibold mb-0.5 ${role === 'mentor' ? 'text-[#1B3A6B]' : 'text-gray-700'}`}>
              Recommended
            </div>
            <div className="text-xs text-gray-400 leading-snug">Cleared the board</div>
          </button>
        </div>
      </div>

      {/* Server error */}
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="h-10 w-full rounded-md bg-[#1B3A6B] text-white text-sm font-semibold hover:bg-[#1B3A6B]/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Creating account…' : 'Create Account'}
      </button>
    </form>
  )
}

// ─── Step 2 ───────────────────────────────────────────────────────────────────

interface Step2Props {
  step1Data: Step1Data
  userId: string
}

function Step2({ step1Data, userId }: Step2Props) {
  const router = useRouter()
  const { role } = step1Data

  const [ssbBoard, setSsbBoard] = useState('')
  const [service, setService] = useState('')
  const [entryType, setEntryType] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Step2Data>>({})

  function validate(): boolean {
    const errors: Partial<Step2Data> = {}
    if (!ssbBoard) errors.ssbBoard = 'Please select an SSB board.'
    if (role === 'mentor') {
      if (!service) errors.service = 'Please select a service.'
      if (!entryType) errors.entryType = 'Please select an entry type.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!validate()) return

    setLoading(true)
    const supabase = createClient()

    const profilePayload: Record<string, string> = {
      user_id: userId,
      full_name: step1Data.fullName,
      role,
      ssb_board: ssbBoard,
    }
    if (role === 'mentor') {
      profilePayload.service = service
      profilePayload.entry_type = entryType
    }

    const { error: dbError } = await supabase.from('profiles').upsert(profilePayload)
    setLoading(false)

    if (dbError) {
      setError(dbError.message)
      return
    }

    router.push('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <p className="text-sm text-gray-600 -mt-1">
        {role === 'aspirant'
          ? 'Which SSB board are you preparing for?'
          : 'Which SSB board did you clear?'}
      </p>

      {/* SSB Board */}
      <div className="flex flex-col gap-1.5">
        <Label className="text-sm font-medium text-[#1B3A6B]">SSB Board</Label>
        <Select value={ssbBoard} onValueChange={(v) => { setSsbBoard(v ?? ''); setFieldErrors((p) => ({ ...p, ssbBoard: undefined })) }}>
          <SelectTrigger className={fieldErrors.ssbBoard ? 'border-red-400' : ''}>
            <SelectValue placeholder="Select a board…" />
          </SelectTrigger>
          <SelectContent>
            {SSB_BOARDS.map((board) => (
              <SelectItem key={board} value={board}>
                {board}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {fieldErrors.ssbBoard && <p className="text-xs text-red-500">{fieldErrors.ssbBoard}</p>}
      </div>

      {/* Mentor-only fields */}
      {role === 'mentor' && (
        <>
          <div className="flex flex-col gap-1.5">
            <Label className="text-sm font-medium text-[#1B3A6B]">Service</Label>
            <Select value={service} onValueChange={(v) => { setService(v ?? ''); setFieldErrors((p) => ({ ...p, service: undefined })) }}>
              <SelectTrigger className={fieldErrors.service ? 'border-red-400' : ''}>
                <SelectValue placeholder="Select a service…" />
              </SelectTrigger>
              <SelectContent>
                {SERVICES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldErrors.service && <p className="text-xs text-red-500">{fieldErrors.service}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-sm font-medium text-[#1B3A6B]">Entry Type</Label>
            <Select value={entryType} onValueChange={(v) => { setEntryType(v ?? ''); setFieldErrors((p) => ({ ...p, entryType: undefined })) }}>
              <SelectTrigger className={fieldErrors.entryType ? 'border-red-400' : ''}>
                <SelectValue placeholder="Select an entry type…" />
              </SelectTrigger>
              <SelectContent>
                {ENTRY_TYPES.map((et) => (
                  <SelectItem key={et} value={et}>
                    {et}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldErrors.entryType && <p className="text-xs text-red-500">{fieldErrors.entryType}</p>}
          </div>
        </>
      )}

      {/* Server error */}
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="h-10 w-full rounded-md bg-[#1B3A6B] text-white text-sm font-semibold hover:bg-[#1B3A6B]/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Saving…' : 'Complete Setup'}
      </button>
    </form>
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function SignupForm() {
  const searchParams = useSearchParams()
  const roleParam = searchParams.get('role')
  const defaultRole: Role = roleParam === 'mentor' ? 'mentor' : 'aspirant'

  const [step, setStep] = useState<1 | 2>(1)
  const [step1Data, setStep1Data] = useState<Step1Data | null>(null)
  const [userId, setUserId] = useState<string>('')

  function handleStep1Success(data: Step1Data, uid: string) {
    setStep1Data(data)
    setUserId(uid)
    setStep(2)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Step indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step === 1 ? 'bg-[#1B3A6B] text-white' : 'bg-[#1B3A6B] text-[#1B3A6B]'
              }`}
            >
              {step === 1 ? '1' : '✓'}
            </div>
            <span className={`text-xs font-medium ${step === 1 ? 'text-[#1B3A6B]' : 'text-[#1B3A6B]'}`}>
              Your Details
            </span>
          </div>
          <div className="h-px w-8 bg-gray-200" />
          <div className="flex items-center gap-2">
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step === 2 ? 'bg-[#1B3A6B] text-white' : 'bg-gray-100 text-gray-400'
              }`}
            >
              2
            </div>
            <span className={`text-xs font-medium ${step === 2 ? 'text-[#1B3A6B]' : 'text-gray-400'}`}>
              Board Info
            </span>
          </div>
        </div>
        <span className="text-xs text-gray-400">Step {step} of 2</span>
      </div>

      {step === 1 && <Step1 defaultRole={defaultRole} onSuccess={handleStep1Success} />}

      {step === 2 && step1Data && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-base font-bold text-[#1B3A6B]">One more thing</h2>
            <p className="text-sm text-gray-500">Help us personalise your experience.</p>
          </div>
          <Step2 step1Data={step1Data} userId={userId} />
        </div>
      )}
    </div>
  )
}
