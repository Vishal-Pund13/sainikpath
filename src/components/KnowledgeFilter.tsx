'use client'

import { useState } from 'react'
import ArticleCard from '@/components/ArticleCard'
import { SPECIALIZATIONS } from '@/lib/data/specializations'

interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  read_time: string
  published_at: string
  specialization?: string
}

interface KnowledgeFilterProps {
  articles: Article[]
  categories: string[]
}

const PAGE_SIZE = 6

export default function KnowledgeFilter({ articles, categories }: KnowledgeFilterProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeSpec, setActiveSpec] = useState('')
  const [page, setPage] = useState(1)

  const filtered = articles.filter((a) => {
    if (activeCategory !== 'All' && a.category !== activeCategory) return false
    if (activeSpec && a.specialization !== activeSpec) return false
    return true
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleCategoryChange(cat: string) {
    setActiveCategory(cat)
    setPage(1)
  }

  function handleSpecChange(spec: string) {
    setActiveSpec(spec === activeSpec ? '' : spec)
    setPage(1)
  }

  return (
    <div className="w-full">
      {/* ── Category tab bar ─────────────────────────────────────────────── */}
      <div className="overflow-x-auto">
        <div className="flex gap-0 border-b border-gray-200 mb-5 min-w-max">
          {categories.map((cat) => {
            const isActive = cat === activeCategory
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-3 text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A6B] ${
                  isActive
                    ? 'font-semibold border-b-2 border-[#1B3A6B]'
                    : 'text-gray-500 hover:text-gray-900 border-b-2 border-transparent'
                }`}
                style={isActive ? { color: '#0F2347' } : {}}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Specialization pill row ───────────────────────────────────────── */}
      <div className="overflow-x-auto pb-1 mb-6">
        <div className="flex items-center gap-2 w-max">
          {SPECIALIZATIONS.map((spec) => {
            const active = activeSpec === spec
            return (
              <button
                key={spec}
                onClick={() => handleSpecChange(spec)}
                className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                style={
                  active
                    ? { backgroundColor: '#1B3A6B', color: '#ffffff', border: '1px solid #1B3A6B' }
                    : { backgroundColor: '#F5F2EC', color: '#6b7280', border: '1px solid rgba(27,58,107,0.15)' }
                }
              >
                {spec}
              </button>
            )
          })}
          {activeSpec && (
            <button
              onClick={() => { setActiveSpec(''); setPage(1) }}
              className="shrink-0 text-xs text-gray-400 hover:text-[#1B3A6B] transition-colors underline underline-offset-2 ml-1"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* ── Article list ──────────────────────────────────────────────────── */}
      {paginated.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-lg font-semibold text-[#0F2347]">
            No articles match your filters
          </p>
          <p className="text-sm text-gray-500">Try a different category or specialization.</p>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto divide-y divide-gray-100">
          {paginated.map((article) => (
            <ArticleCard
              key={article.id}
              slug={article.slug}
              title={article.title}
              excerpt={article.excerpt}
              category={article.category}
              author={article.author}
              read_time={article.read_time}
              published_at={article.published_at}
              specialization={article.specialization}
            />
          ))}
        </div>
      )}

      {/* ── Pagination ────────────────────────────────────────────────────── */}
      {totalPages > 1 && (
        <div className="mt-10 max-w-3xl mx-auto flex items-center justify-between">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="text-sm text-gray-500 hover:text-[#0F2347] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>

          <span className="text-sm text-gray-400">
            {page} / {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="text-sm text-gray-500 hover:text-[#0F2347] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  )
}
