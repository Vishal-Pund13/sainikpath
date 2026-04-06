'use client'

import { useState } from 'react'
import { MessageSquare, Video, Smartphone, Shield } from 'lucide-react'
import ComingSoonModal from '@/components/ComingSoonModal'

const COMING_SOON_FEATURES = [
  {
    icon: MessageSquare,
    name: 'Discussion Board',
    description: 'Ask questions, share experiences, help each other',
  },
  {
    icon: Video,
    name: 'Live Video Sessions',
    description: 'Real-time mentoring sessions with verified officers',
  },
  {
    icon: Smartphone,
    name: 'Mobile App',
    description: 'SainikPath in your pocket, wherever you go',
  },
  {
    icon: Shield,
    name: 'Mentor Verification Portal',
    description: 'Rigorous verification for all mentor profiles',
  },
]

export default function ComingSoonSection() {
  const [modalFeature, setModalFeature] = useState<{
    name: string
    description: string
  } | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {COMING_SOON_FEATURES.map((feature) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.name}
              className="flex items-start gap-4 rounded-lg border p-5 transition-colors cursor-pointer group"
              style={{ borderColor: 'rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' }}
              onClick={() => setModalFeature({ name: feature.name, description: feature.description })}
            >
              {/* Icon */}
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded"
                style={{ backgroundColor: 'rgba(201,168,76,0.12)' }}
              >
                <Icon className="h-4 w-4" style={{ color: '#1B3A6B' }} strokeWidth={1.75} />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-white">{feature.name}</h3>
                  <span
                    className="shrink-0 text-[10px] font-bold uppercase tracking-widest rounded px-2 py-0.5"
                    style={{ color: '#1B3A6B', backgroundColor: 'rgba(201,168,76,0.12)' }}
                  >
                    Soon
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{feature.description}</p>
                <button
                  className="mt-3 text-xs text-gray-400 hover:text-white transition-colors underline underline-offset-4"
                  onClick={(e) => {
                    e.stopPropagation()
                    setModalFeature({ name: feature.name, description: feature.description })
                  }}
                >
                  Notify me →
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <ComingSoonModal
        isOpen={modalFeature !== null}
        onClose={() => setModalFeature(null)}
        featureName={modalFeature?.name ?? ''}
        description={modalFeature?.description}
      />
    </>
  )
}
