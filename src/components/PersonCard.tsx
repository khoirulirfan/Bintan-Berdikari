import Image from 'next/image'
import Link from 'next/link'
import type { Person } from '@/types'
import { cn } from '@/lib/utils'
import { MapPin, ArrowRight } from 'lucide-react'

interface PersonCardProps {
  person: Person
  className?: string
}

export function PersonCard({ person, className }: PersonCardProps) {
  return (
    <Link
      href={`/people/${person.slug}`}
      className={cn('group block card-base card-hover overflow-visible', className)}
    >
      <div className="p-6 flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4 ring-4 ring-sand-200 group-hover:ring-ocean-200 transition-all duration-300">
          <Image
            src={person.photo.src.startsWith('[') || person.photo.src.startsWith('https')
              ? (person.photo.src.startsWith('[')
                  ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80'
                  : person.photo.src)
              : person.photo.src}
            alt={person.photo.alt}
            fill
            className="object-cover img-zoom"
            sizes="96px"
          />
        </div>

        {/* Placeholder badge */}
        {person.status === 'placeholder' && (
          <span className="placeholder-badge mb-2">Identitas pending</span>
        )}

        {/* Name */}
        <h3 className="font-serif font-semibold text-charcoal text-base mb-1 leading-snug">
          {person.name}
        </h3>

        {/* Occupation */}
        <p className="font-sans text-xs font-semibold text-ocean-600 tracking-wide uppercase mb-2">
          {person.occupation}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-charcoal-muted/60 font-sans mb-3">
          <MapPin size={10} />
          <span>{person.village}</span>
        </div>

        {/* Bio */}
        <p className="font-sans text-sm text-charcoal-muted/80 leading-relaxed line-clamp-3 mb-4">
          {person.shortBio}
        </p>

        {/* Quote */}
        {person.quote && !person.quote.startsWith('[') && (
          <blockquote className="font-serif italic text-sm text-ocean-700 border-t border-stone-100 pt-3 mt-auto">
            "{person.quote}"
          </blockquote>
        )}

        <span className="inline-flex items-center gap-1 text-ocean-600 text-xs font-sans font-medium mt-3
                         opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:gap-2">
          Baca cerita <ArrowRight size={11} />
        </span>
      </div>
    </Link>
  )
}
