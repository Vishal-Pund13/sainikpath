const stats = [
  {
    number: '5L+',
    label: 'Aspirants Annually',
    subtitle: 'attempt SSB each year',
  },
  {
    number: '~4%',
    label: 'Recommendation Rate',
    subtitle: 'the hardest selection process',
  },
  {
    number: '35+',
    label: 'SSB Boards',
    subtitle: 'across India',
  },
]

export default function StatsBar() {
  return (
    <section style={{ backgroundColor: '#1B3A6B' }} className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop: horizontal row with gold dividers */}
        <div className="hidden sm:flex items-center">
          {stats.map((stat, index) => (
            <div key={stat.label} className="contents">
              <div
                className="flex flex-col items-center text-center flex-1 px-8"
              >
                <span className="text-5xl font-black tracking-tight" style={{ color: '#1B3A6B' }}>
                  {stat.number}
                </span>
                <span className="mt-1 text-sm text-gray-400">{stat.label}</span>
              </div>

              {/* Gold vertical divider */}
              {index < stats.length - 1 && (
                <div
                  className="w-px self-stretch"
                  style={{ backgroundColor: '#1B3A6B30' }}
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>

        {/* Mobile: stacked with horizontal dividers */}
        <div className="flex flex-col sm:hidden gap-0">
          {stats.map((stat, index) => (
            <div key={stat.label}>
              <div className="flex flex-col items-center text-center py-8">
                <span className="text-5xl font-black tracking-tight" style={{ color: '#1B3A6B' }}>
                  {stat.number}
                </span>
                <span className="mt-1 text-sm text-gray-400">{stat.label}</span>
              </div>
              {index < stats.length - 1 && (
                <div
                  className="border-b mx-auto w-1/2"
                  style={{ borderColor: '#1B3A6B30' }}
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
