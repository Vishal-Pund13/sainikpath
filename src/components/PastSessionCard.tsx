'use client'

import { Calendar, User } from 'lucide-react'
import { toast } from 'sonner'

interface PastSessionCardProps {
  title: string
  speaker: string
  date: string
}

export default function PastSessionCard({ title, speaker, date }: PastSessionCardProps) {
  function handleWatchRecording() {
    toast('Coming Soon', {
      description: 'Session recordings will be available soon. Stay tuned!',
    })
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-100 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-snug text-gray-600">{title}</h3>
        <span className="shrink-0 rounded border border-gray-200 px-2 py-0.5 text-[10px] font-medium text-gray-400">
          Session Complete
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <User className="h-3.5 w-3.5 text-gray-300" />
          <span>{speaker}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Calendar className="h-3.5 w-3.5 text-gray-300" />
          <span>{date}</span>
        </div>
      </div>

      <button
        onClick={handleWatchRecording}
        className="mt-1 w-fit text-xs text-gray-400 underline underline-offset-2 hover:text-gray-600 transition-colors"
      >
        Watch Recording
      </button>
    </div>
  )
}
