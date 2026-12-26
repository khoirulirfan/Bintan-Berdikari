import Link from 'next/link'
import Image from 'next/image'
import { MapPin, ArrowRight } from 'lucide-react'
import type { Destination } from '@/types'
import { categoryLabels, categoryColors } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface DestinationCardProps {
  destination: Destination
  variant?: 'default' | 'wide' | 'compact'
  className?: string
}

export function DestinationCard({ destination, variant = 'default', className }: DestinationCardProps) {
  const primaryCategory = destination.category[0]

  if (variant === 'wide') {
    return (
      <Link
        href={`/explore/${destination.slug}`}
        className={cn('group relative overflow-hidden rounded-2xl block', className)}
        style={{ aspectRatio: '21/9' }}
      >
        <Image
          src={destination.heroImage.src.startsWith('[')
            ? 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1600&q=80'
            : destination.heroImage.src}
          alt={destination.heroImage.alt}
          fill
          className="object-cover img-zoom"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/30 to-transparent" />
        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end max-w-xl">
          <div className="flex items-center gap-2 mb-3">
            {destination.category.slice(0, 2).map((cat) => (
              <span key={cat} className={cn('category-pill', categoryColors[cat] || 'bg-ocean-100 text-ocean-800')}>
                {categoryLabels[cat] || cat}
              </span>
            ))}
          </div>
          <h3 className="font-serif font-bold text-white text-2xl md:text-3xl mb-2 text-balance">
            {destination.name}
          </h3>
          <div className="flex items-center gap-1.5 text-white/70 text-sm font-sans mb-3">
            <MapPin size={13} />
            <span>{destination.district}</span>
          </div>
          <p className="text-white/80 text-sm font-sans line-clamp-2 mb-4">
            {destination.shortDescription}
          </p>
          <span className="inline-flex items-center gap-2 text-white font-sans text-sm font-medium 
                           group-hover:gap-3 transition-all duration-200">
            Baca cerita <ArrowRight size={15} />
          </span>
        </div>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link
        href={`/explore/${destination.slug}`}
        className={cn('group flex gap-3 items-center p-3 rounded-xl hover:bg-stone-100 transition-colors duration-200', className)}
      >
        <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={destination.heroImage.src.startsWith('[')
              ? 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=200&q=80'
              : destination.heroImage.src}
            alt={destination.heroImage.alt}
            fill
            className="object-cover img-zoom"
            sizes="56px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-serif font-semibold text-sm text-charcoal leading-snug truncate">
            {destination.name}
          </h3>
          <div className="flex items-center gap-1 text-xs text-charcoal-muted/60 font-sans mt-0.5">
            <MapPin size={10} />
            <span>{destination.district}</span>
          </div>
        </div>
        <ArrowRight size={14} className="text-ocean-600 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>
    )
  }

  // Default
  return (
    <Link
      href={`/explore/${destination.slug}`}
      className={cn('group card-base card-hover block', className)}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <Image
          src={destination.heroImage.src.startsWith('[')
            ? 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80'
            : destination.heroImage.src}
          alt={destination.heroImage.alt}
          fill
          className="object-cover img-zoom"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {destination.status === 'placeholder' && (
          <div className="absolute top-3 right-3">
            <span className="placeholder-badge">Konten pending</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-charcoal/50 to-transparent">
          <div className="flex items-center gap-1 text-white/90 text-xs font-sans">
            <MapPin size={10} />
            <span>{destination.district}</span>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {destination.category.slice(0, 2).map((cat) => (
            <span key={cat} className={cn('category-pill', categoryColors[cat] || 'bg-ocean-100 text-ocean-800')}>
              {categoryLabels[cat] || cat}
            </span>
          ))}
        </div>
        <h3 className="heading-card text-charcoal mb-2 group-hover:text-ocean-700 transition-colors duration-200">
          {destination.name}
        </h3>
        <p className="text-sm text-charcoal-muted/80 line-clamp-2 mb-4 font-sans leading-relaxed">
          {destination.shortDescription}
        </p>
        <span className="inline-flex items-center gap-1.5 text-ocean-600 font-sans text-sm font-medium
                         group-hover:gap-2.5 transition-all duration-200">
          Baca cerita <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  )
}
