'use client'

import { useEffect, useState } from 'react'
import { MapPin, Info } from 'lucide-react'
import { mapMarkers } from '@/data/map-markers'
import { categoryLabels, categoryColors } from '@/lib/utils'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import type { MapMarker } from '@/types'

// Category filter options for map
const MAP_CATS = ['beaches', 'budaya', 'heritage', 'ekowisata', 'kuliner', 'desa', 'umkm']

const CAT_ICONS: Record<string, string> = {
  beaches: '🏖',
  budaya: '🎭',
  heritage: '🏛',
  ekowisata: '🌿',
  kuliner: '🍽',
  desa: '🏘',
  umkm: '🏪',
}

export default function MapPage() {
  const [MapComponent, setMapComponent] = useState<React.ComponentType<{
    markers: MapMarker[]
    selected: string[]
  }> | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const [activeMarker, setActiveMarker] = useState<MapMarker | null>(null)

  useEffect(() => {
    // Dynamically import Leaflet-based map to avoid SSR issues
    import('@/components/MapView').then((mod) => {
      setMapComponent(() => mod.MapView)
    })
  }, [])

  const filtered = mapMarkers.filter(
    (m) => selected.length === 0 || selected.includes(m.category)
  )

  const toggle = (cat: string) =>
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))

  return (
    <div className="flex flex-col h-[calc(100vh-72px)]">
      {/* Top bar */}
      <div className="bg-white border-b border-stone-100 flex-shrink-0 z-10">
        <div className="container-editorial py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans text-sm font-semibold text-charcoal mr-2">Filter:</span>
            {MAP_CATS.map((cat) => {
              const isSelected = selected.includes(cat)
              return (
                <button
                  key={cat}
                  onClick={() => toggle(cat)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sans text-xs font-medium border transition-all duration-200',
                    isSelected
                      ? 'bg-ocean-800 text-white border-ocean-800'
                      : 'bg-white text-charcoal-muted border-stone-200 hover:border-ocean-300'
                  )}
                >
                  <span>{CAT_ICONS[cat] || ''}</span>
                  {categoryLabels[cat] || cat}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Map area */}
      <div className="flex-1 relative">
        {MapComponent ? (
          <MapComponent markers={filtered} selected={selected} />
        ) : (
          /* Placeholder while Leaflet loads */
          <div className="absolute inset-0 bg-ocean-50 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-ocean-100 flex items-center justify-center mx-auto mb-4 animate-pulse">
                <MapPin size={28} className="text-ocean-600" />
              </div>
              <p className="font-sans text-charcoal-muted text-sm">Memuat peta…</p>
            </div>
          </div>
        )}

        {/* Info panel */}
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-10">
          {activeMarker ? (
            <div className="bg-white rounded-2xl shadow-xl p-5">
              <button
                onClick={() => setActiveMarker(null)}
                className="absolute top-3 right-3 text-charcoal-muted/50 hover:text-charcoal text-xs"
              >
                ✕
              </button>
              <span className={cn('category-pill mb-2', categoryColors[activeMarker.category] || 'bg-ocean-100 text-ocean-800')}>
                {categoryLabels[activeMarker.category] || activeMarker.category}
              </span>
              <h3 className="font-serif font-semibold text-charcoal text-lg mb-2">{activeMarker.name}</h3>
              <p className="font-sans text-sm text-charcoal-muted mb-3">{activeMarker.shortDescription}</p>
              {activeMarker.coordinates.isPlaceholder && (
                <p className="font-sans text-xs text-sand-600 italic mb-3">📍 Koordinat perkiraan</p>
              )}
              {activeMarker.linkedSlug && (
                <Link
                  href={`/${activeMarker.linkedType === 'destination' ? 'explore' : activeMarker.linkedType}/${activeMarker.linkedSlug}`}
                  className="btn-primary text-xs px-4 py-2"
                >
                  Baca cerita →
                </Link>
              )}
            </div>
          ) : (
            <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
              <Info size={15} className="text-ocean-600 flex-shrink-0" />
              <p className="font-sans text-xs text-charcoal-muted">
                Klik pada marker untuk melihat informasi.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
