'use client'

interface TestimonialCardProps {
  name: string
  board: string
  year: number
  quote: string
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

export default function TestimonialCard({
  name,
  board,
  year,
  quote,
}: TestimonialCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-gray-100 bg-white p-6 transition-colors hover:border-gray-200">
      {/* Large decorative quotation mark */}
      <span
        className="font-serif text-6xl leading-none select-none"
        style={{ color: '#1B3A6B15', lineHeight: 1 }}
        aria-hidden
      >
        &ldquo;
      </span>

      {/* Quote */}
      <blockquote className="-mt-3 text-base italic leading-relaxed text-gray-700">
        {quote}
      </blockquote>

      {/* Attribution */}
      <div className="flex items-center gap-3 pt-2">
        {/* Avatar */}
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold"
          style={{ backgroundColor: '#1B3A6B', color: '#1B3A6B', width: 36, height: 36 }}
        >
          {getInitials(name)}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#1B3A6B]">{name}</p>
          <p className="truncate text-xs" style={{ color: '#1B3A6B' }}>
            Cleared {board}&nbsp;&middot;&nbsp;{year}
          </p>
        </div>
      </div>
    </div>
  )
}
