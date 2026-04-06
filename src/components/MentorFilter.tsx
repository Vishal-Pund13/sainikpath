'use client'

import { useState } from 'react'
import MentorCard from '@/components/MentorCard'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Mentor {
  id: string
  name: string
  board_cleared: string
  service: string
  entry_type: string
  bio: string
  help_tags: string[]
  sessions_count: number
  is_verified: boolean
  mentor_category: 'veteran' | 'recommended'
  is_ambassador?: boolean
}

interface MentorFilterProps {
  mentors: Mentor[]
  boards: string[]
  services: string[]
  entryTypes: string[]
}

export default function MentorFilter({
  mentors,
  boards,
  services,
  entryTypes,
}: MentorFilterProps) {
  const [selectedBoard, setSelectedBoard] = useState('')
  const [selectedService, setSelectedService] = useState('')
  const [selectedEntry, setSelectedEntry] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const hasFilters =
    selectedBoard !== '' ||
    selectedService !== '' ||
    selectedEntry !== '' ||
    selectedCategory !== ''

  const filtered = mentors.filter((m) => {
    if (selectedBoard && m.board_cleared !== selectedBoard) return false
    if (selectedService && m.service !== selectedService) return false
    if (selectedEntry && m.entry_type !== selectedEntry) return false
    if (selectedCategory && m.mentor_category !== selectedCategory) return false
    return true
  })

  function clearFilters() {
    setSelectedBoard('')
    setSelectedService('')
    setSelectedEntry('')
    setSelectedCategory('')
  }

  return (
    <div className="w-full">
      {/* Filter bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:flex-wrap pb-6 border-b border-gray-100">
        {/* Category filter */}
        <div className="flex flex-col gap-1 md:w-48">
          <label className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Mentor Type
          </label>
          <Select value={selectedCategory} onValueChange={(v) => setSelectedCategory(v ?? '')}>
            <SelectTrigger className="bg-white border-gray-200 text-[#1B3A6B] text-sm rounded-lg h-9">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="veteran">Verified Veterans</SelectItem>
              <SelectItem value="recommended">Recommended Candidates</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Board filter */}
        <div className="flex flex-col gap-1 md:w-56">
          <label className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Board
          </label>
          <Select value={selectedBoard} onValueChange={(v) => setSelectedBoard(v ?? '')}>
            <SelectTrigger className="bg-white border-gray-200 text-[#1B3A6B] text-sm rounded-lg h-9">
              <SelectValue placeholder="All Boards" />
            </SelectTrigger>
            <SelectContent>
              {boards.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Service filter */}
        <div className="flex flex-col gap-1 md:w-44">
          <label className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Service
          </label>
          <Select value={selectedService} onValueChange={(v) => setSelectedService(v ?? '')}>
            <SelectTrigger className="bg-white border-gray-200 text-[#1B3A6B] text-sm rounded-lg h-9">
              <SelectValue placeholder="All Services" />
            </SelectTrigger>
            <SelectContent>
              {services.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Entry type filter */}
        <div className="flex flex-col gap-1 md:w-44">
          <label className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Entry Type
          </label>
          <Select value={selectedEntry} onValueChange={(v) => setSelectedEntry(v ?? '')}>
            <SelectTrigger className="bg-white border-gray-200 text-[#1B3A6B] text-sm rounded-lg h-9">
              <SelectValue placeholder="All Entries" />
            </SelectTrigger>
            <SelectContent>
              {entryTypes.map((e) => (
                <SelectItem key={e} value={e}>
                  {e}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Clear filters */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="self-end text-xs text-gray-400 hover:text-[#1B3A6B] transition-colors underline underline-offset-2 pb-2"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="mt-5 text-sm text-gray-500">
        Showing{' '}
        <span className="font-semibold text-[#1B3A6B]">{filtered.length}</span>{' '}
        mentor{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* Mentor grid */}
      {filtered.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center py-16">
          <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-lg">
            —
          </div>
          <p className="text-base font-semibold text-[#1B3A6B]">
            No mentors match your filters
          </p>
          <p className="text-sm text-gray-500 max-w-xs">
            Try adjusting or clearing your filters.
          </p>
          <button
            onClick={clearFilters}
            className="mt-2 text-sm font-medium text-[#1B3A6B] underline underline-offset-2 hover:opacity-70 transition-opacity"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((mentor) => (
            <MentorCard
              key={mentor.id}
              id={mentor.id}
              name={mentor.name}
              board_cleared={mentor.board_cleared}
              service={mentor.service}
              entry_type={mentor.entry_type}
              bio={mentor.bio}
              help_tags={mentor.help_tags}
              sessions_count={mentor.sessions_count}
              is_verified={mentor.is_verified}
              mentor_category={mentor.mentor_category}
            />
          ))}
        </div>
      )}
    </div>
  )
}
