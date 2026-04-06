import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import KnowledgeFilter from '@/components/KnowledgeFilter'
import { SEED_ARTICLES, ARTICLE_CATEGORIES } from '@/lib/data/seed'

export const metadata: Metadata = {
  title: 'Knowledge Hub',
  description:
    'SSB preparation articles written by recommended candidates — covering GTO, Psychology, Personal Interview, Current Affairs, and more.',
}

export default function KnowledgePage() {
  return (
    <>
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="w-full py-16" style={{ backgroundColor: '#1B3A6B' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#C9A84C' }}>
            LEARN
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Knowledge Hub
          </h1>
          <p className="mt-3 text-lg leading-relaxed max-w-xl" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Written by recommended candidates. Grounded in real SSB experience.
          </p>
        </div>
      </section>

      {/* ── Filter + Articles ─────────────────────────────────────────────── */}
      <section className="w-full bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <KnowledgeFilter articles={SEED_ARTICLES} categories={ARTICLE_CATEGORIES} />
        </div>
      </section>

      <Footer />
    </>
  )
}
