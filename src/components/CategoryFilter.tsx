'use client'

import { cn } from '@/lib/utils'
import { categoryLabels } from '@/lib/utils'
import { X } from 'lucide-react'

interface CategoryFilterProps {
  categories: string[]
  selected: string[]
  onToggle: (cat: string) => void
  onClear?: () => void
  className?: string
}

const categoryIcons: Record<string, string> = {
  alam: '🌿',
  budaya: '🎭',
  kuliner: '🍽️',
  sejarah: '🏛️',
  umkm: '🏪',
  ekowisata: '🌊',
  desa: '🏘️',
  aktivitas: '🚤',
  people: '👥',
  culture: '🎭',
  food: '🍽️',
  nature: '🌿',
  history: '🏛️',
  community: '🤝',
  'kkn-journal': '📓',
}

export function CategoryFilter({
  categories,
  selected,
  onToggle,
  onClear,
  className,
}: CategoryFilterProps) {
  return (
    <div className={cn('flex flex-wrap gap-2 items-center', className)}>
      {categories.map((cat) => {
        const isSelected = selected.includes(cat)
        return (
          <button
            key={cat}
            onClick={() => onToggle(cat)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-sm font-medium',
              'transition-all duration-200 border',
              isSelected
                ? 'bg-ocean-800 text-white border-ocean-800 shadow-sm'
                : 'bg-white text-charcoal-muted border-stone-200 hover:border-ocean-300 hover:text-ocean-700'
            )}
            aria-pressed={isSelected}
          >
            <span>{categoryIcons[cat] || ''}</span>
            <span>{categoryLabels[cat] || cat}</span>
          </button>
        )
      })}
      {selected.length > 0 && onClear && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 px-3 py-2 rounded-full text-xs font-sans text-charcoal-muted/60
                     hover:text-charcoal transition-colors duration-200"
          aria-label="Hapus semua filter"
        >
          <X size={12} />
          <span>Hapus filter</span>
        </button>
      )}
    </div>
  )
}
