import type { JournalEntry } from '@/types'
import { cn } from '@/lib/utils'
import { BookOpen } from 'lucide-react'
import Link from 'next/link'

interface TimelineProps {
  entries: JournalEntry[]
  className?: string
}

export function Timeline({ entries, className }: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {/* Vertical line */}
      <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-ocean-300 via-ocean-200 to-transparent" />

      <div className="space-y-10">
        {entries.map((entry, index) => (
          <div key={entry.id} className="relative flex gap-6 group">
            {/* Node */}
            <div className={cn(
              'relative flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center z-10',
              'transition-all duration-300 group-hover:scale-110',
              entry.status === 'published'
                ? 'bg-ocean-800 border-ocean-800 text-white'
                : 'bg-sand-100 border-sand-300 text-sand-600'
            )}>
              <span className="font-serif font-bold text-xs">
                {entry.dayNumber}
              </span>
            </div>

            {/* Content */}
            <div className={cn(
              'flex-1 pb-2',
              index < entries.length - 1 && 'border-b border-stone-100'
            )}>
              <div className="flex items-center gap-3 mb-2">
                <span className="eyebrow text-[10px]">Hari {entry.dayNumber}</span>
                {entry.date && !entry.date.startsWith('[') && (
                  <span className="font-sans text-xs text-charcoal-muted/50">{entry.date}</span>
                )}
                {entry.status === 'placeholder' && (
                  <span className="placeholder-badge">Akan diisi</span>
                )}
              </div>
              <h3 className="font-serif font-semibold text-charcoal text-lg mb-2 group-hover:text-ocean-700 transition-colors">
                {entry.title}
              </h3>
              <p className="font-sans text-sm text-charcoal-muted/80 leading-relaxed mb-3">
                {entry.excerpt}
              </p>
              {entry.location && (
                <p className="font-sans text-xs text-charcoal-muted/50 italic">📍 {entry.location}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
