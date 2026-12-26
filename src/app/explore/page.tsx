'use client'

import { useState, useMemo } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { DestinationCard } from '@/components/DestinationCard'
import { CategoryFilter } from '@/components/CategoryFilter'
import { destinations } from '@/data/destinations'
import { Search } from 'lucide-react'

const CATEGORIES = ['alam', 'budaya', 'kuliner', 'sejarah', 'umkm', 'ekowisata', 'desa', 'aktivitas']

export default function ExplorePage() {
  const [selected, setSelected] = useState<string[]>([])
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchesCat = selected.length === 0 || d.category.some((c) => selected.includes(c))
      const matchesQuery =
        query === '' ||
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
        d.district.toLowerCase().includes(query.toLowerCase())
      return matchesCat && matchesQuery
    })
  }, [selected, query])

  const toggle = (cat: string) =>
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))

  return (
    <div>
      {/* Page header */}
      <section className="bg-ocean-950 text-white section pb-0">
        <div className="container-editorial">
          <p className="eyebrow text-ocean-400 mb-4">Jelajahi</p>
          <h1 className="font-serif font-bold text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Temukan Bintan
          </h1>
          <p className="font-sans text-white/70 text-base max-w-2xl leading-relaxed mb-10">
            Dari pantai alami hingga desa bersejarah, dari hutan mangrove hingga situs budaya Melayu — jelajahi semua yang ditawarkan Bintan.
          </p>

          {/* Search */}
          <div className="relative max-w-lg mb-8">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-muted/50" />
            <input
              type="search"
              placeholder="Cari destinasi, daerah, atau kategori..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white font-sans text-sm text-charcoal
                         placeholder:text-charcoal-muted/40 outline-none focus:ring-2 focus:ring-ocean-400"
              aria-label="Cari destinasi"
            />
          </div>
        </div>
      </section>

      {/* Filter bar */}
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

      {/* Results */}
      <section className="section bg-cream">
        <div className="container-editorial">
          <div className="flex items-center justify-between mb-8">
            <p className="font-sans text-sm text-charcoal-muted/60">
              {filtered.length} destinasi ditemukan
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-serif text-2xl text-charcoal-muted/40 mb-3">Tidak ditemukan</p>
              <p className="font-sans text-sm text-charcoal-muted/50">Coba ubah filter atau kata pencarian.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
