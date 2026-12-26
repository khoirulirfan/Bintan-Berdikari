'use client'

import { useState, useMemo } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { StoryCard } from '@/components/StoryCard'
import { CategoryFilter } from '@/components/CategoryFilter'
import { stories } from '@/data/stories'

const CATEGORIES = ['people', 'culture', 'food', 'nature', 'history', 'community', 'kkn-journal']

export default function StoriesPage() {
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(() => {
    return stories.filter((s) =>
      selected.length === 0 || selected.includes(s.category)
    )
  }, [selected])

  const toggle = (cat: string) =>
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))

  const featured = stories.find((s) => s.status === 'published')
  const rest = stories.filter((s) => s.id !== featured?.id)

  return (
    <div>
      {/* Header */}
      <section className="bg-white border-b border-stone-100 py-16 md:py-20">
        <div className="container-editorial">
          <p className="eyebrow mb-4">Cerita</p>
          <h1 className="font-serif font-bold text-charcoal mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Narasi dari Bintan
          </h1>
          <p className="font-sans text-charcoal-muted text-base max-w-2xl leading-relaxed">
            Kumpulan cerita tentang manusia, budaya, kuliner, alam, sejarah, dan komunitas Bintan — dikurasi dan ditulis oleh tim Senandung Bintan.
          </p>
        </div>
      </section>

      {/* Featured story */}
      {featured && (
        <section className="bg-cream py-12">
          <div className="container-editorial">
            <p className="eyebrow mb-5">Cerita Utama</p>
            <StoryCard story={featured} variant="featured" className="w-full" />
          </div>
        </section>
      )}

      {/* Filter & Grid */}
      <div className="bg-white border-b border-stone-100 sticky top-[72px] z-20">
        <div className="container-editorial py-4 overflow-x-auto">
          <CategoryFilter
            categories={CATEGORIES}
            selected={selected}
            onToggle={toggle}
            onClear={() => setSelected([])}
          />
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container-editorial">
          <p className="font-sans text-sm text-charcoal-muted/60 mb-8">
            {filtered.length} cerita ditemukan
          </p>
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-serif text-2xl text-charcoal-muted/40">Tidak ada cerita untuk kategori ini.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
