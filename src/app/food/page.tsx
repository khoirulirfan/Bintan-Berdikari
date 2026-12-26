'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { CategoryFilter } from '@/components/CategoryFilter'
import { SectionHeading } from '@/components/SectionHeading'
import { foods } from '@/data/foods'
import { cn } from '@/lib/utils'

const CATEGORIES = ['makanan', 'seafood', 'jajanan', 'minuman', 'traditional']

const FOOD_CATEGORY_LABELS: Record<string, string> = {
  makanan: 'Makanan',
  seafood: 'Seafood',
  jajanan: 'Jajanan',
  minuman: 'Minuman',
  traditional: 'Tradisional',
}

const FOOD_CATEGORY_COLORS: Record<string, string> = {
  makanan: 'bg-sand-100 text-sand-700',
  seafood: 'bg-ocean-100 text-ocean-700',
  jajanan: 'bg-seafoam-100 text-seafoam-700',
  minuman: 'bg-mangrove-100 text-mangrove-700',
  traditional: 'bg-sand-200 text-sand-800',
}

function safeImgSrc(src: string) {
  return src.startsWith('[') ? 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80' : src
}

export default function FoodPage() {
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(() =>
    foods.filter((f) => selected.length === 0 || selected.includes(f.category)),
    [selected]
  )

  const toggle = (cat: string) =>
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))

  return (
    <div>
      {/* Header */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-sand-50">
        <div className="container-editorial relative z-10">
          <p className="eyebrow mb-4">Rasa Bintan</p>
          <h1 className="font-serif font-bold text-charcoal mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Kuliner yang bercerita tentang Bintan
          </h1>
          <p className="font-sans text-charcoal-muted text-base max-w-2xl leading-relaxed">
            Dari gonggong yang ikonik hingga lempah kuning yang sederhana — setiap makanan di Bintan menyimpan cerita tentang laut, tanah, dan manusianya.
          </p>
        </div>
      </section>

      {/* Filter */}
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
          {/* Featured: Gonggong */}
          {!selected.length && (
            <div className="mb-14">
              <p className="eyebrow mb-5">Ikon Kuliner</p>
              <Link
                href="/food/gonggong"
                className="group relative overflow-hidden rounded-2xl block"
                style={{ aspectRatio: '21/9' }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80"
                  alt="Gonggong, kerang khas Kepulauan Riau"
                  fill className="object-cover img-zoom"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/30 to-transparent" />
                <div className="absolute inset-0 p-8 md:p-14 flex flex-col justify-end max-w-xl">
                  <span className="category-pill bg-ocean-100 text-ocean-800 mb-3 self-start">Seafood · Ikon Lokal</span>
                  <h2 className="font-serif font-bold text-white text-3xl md:text-4xl mb-3">Gonggong</h2>
                  <p className="font-sans text-white/80 text-base mb-4 leading-relaxed">
                    Simbol kuliner Kepulauan Riau. Kerang laut yang direbus dan dicocol — sederhana, ikonik, dan tak tergantikan.
                  </p>
                  <span className="inline-flex items-center gap-2 text-white font-sans text-sm font-medium group-hover:gap-3 transition-all">
                    Baca ceritanya <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((food) => (
              <Link
                key={food.id}
                href={`/food/${food.slug}`}
                className="group card-base card-hover block"
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <Image
                    src={safeImgSrc(food.photo.src)}
                    alt={food.photo.alt}
                    fill className="object-cover img-zoom"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {food.status === 'placeholder' && (
                    <div className="absolute top-3 right-3">
                      <span className="placeholder-badge">Konten pending</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <span className={cn('category-pill mb-3 block w-fit', FOOD_CATEGORY_COLORS[food.category] || 'bg-stone-100 text-stone-600')}>
                    {FOOD_CATEGORY_LABELS[food.category] || food.category}
                  </span>
                  <h3 className="heading-card text-charcoal mb-2 group-hover:text-ocean-700 transition-colors">
                    {food.name}
                  </h3>
                  <p className="text-sm text-charcoal-muted/80 font-sans line-clamp-2 mb-3">
                    {food.shortDescription}
                  </p>
                  {food.origin && (
                    <p className="text-xs text-charcoal-muted/50 font-sans flex items-center gap-1">
                      <MapPin size={10} /> Asal: {food.origin}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
