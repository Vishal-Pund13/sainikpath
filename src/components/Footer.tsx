import Link from 'next/link';
import { Shield } from 'lucide-react';

const footerColumns = [
  {
    heading: 'Platform',
    links: [
      { label: 'Mentor Directory', href: '/mentors' },
      { label: 'Success Stories', href: '/success-stories' },
      { label: 'Knowledge Hub', href: '/knowledge' },
      { label: 'Weekend Sessions', href: '/sessions' },
      { label: 'Become a Mentor', href: '/become-a-mentor' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    heading: 'Learn',
    links: [
      { label: 'SSB Tips', href: '/knowledge' },
      { label: 'GTO Guide', href: '/knowledge' },
      { label: 'Psychology Tests', href: '/knowledge' },
      { label: 'Current Affairs', href: '/knowledge' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Join as Mentor', href: '/become-a-mentor' },
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Login', href: '/login' },
      { label: 'Sign Up', href: '/signup' },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0F2347' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 pb-12 border-b border-white/[0.08]">
          <div className="max-w-xs">
            <Link
              href="/"
              className="inline-flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
            >
              <Shield className="h-5 w-5" style={{ color: '#C9A84C' }} strokeWidth={2} />
              <span className="font-bold text-lg tracking-tight" style={{ color: '#F5F2EC' }}>
                SainikPath
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,242,236,0.55)' }}>
              A community for Indian Armed Forces aspirants — connecting you with people who&apos;ve genuinely lived the journey.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 md:gap-16">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[11px] font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(201,168,76,0.7)' }}>
                  {col.heading}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm transition-colors hover:opacity-100"
                        style={{ color: 'rgba(245,242,236,0.6)' }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'rgba(245,242,236,0.35)' }}>
            &copy; 2025 SainikPath. For India&apos;s next generation of officers.
          </p>
          <p className="text-xs tracking-wider" style={{ color: 'rgba(245,242,236,0.35)' }}>
            Knowledge &middot; Community &middot; Service
          </p>
        </div>

      </div>
    </footer>
  );
}
