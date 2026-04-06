'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

const navLinks = [
  { label: 'Mentors', href: '/mentors' },
  { label: 'Stories', href: '/success-stories' },
  { label: 'Knowledge Hub', href: '/knowledge' },
  { label: 'Become a Mentor', href: '/become-a-mentor' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
      style={{ backgroundColor: '#1B3A6B', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <Shield className="h-5 w-5 text-white" strokeWidth={2} />
          <span className="text-lg font-bold tracking-tight text-white">
            SainikPath
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? 'font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
                style={isActive ? { color: '#C9A84C' } : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-md px-4 h-8 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile: hamburger via Sheet */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="text-white hover:bg-white/10"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72" style={{ backgroundColor: '#1B3A6B', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="flex items-center gap-2 mb-8 mt-2">
                <Shield className="h-5 w-5 text-white" strokeWidth={2} />
                <span className="font-bold text-lg tracking-tight text-white">
                  SainikPath
                </span>
              </div>

              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`px-3 py-2 rounded-md text-sm transition-colors ${
                        isActive
                          ? 'bg-white/15 font-semibold'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      }`}
                      style={isActive ? { color: '#C9A84C' } : undefined}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-8">
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-md px-4 h-9 text-sm font-semibold hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#C9A84C', color: '#0F2347' }}
                >
                  Get Started
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
