import Image from 'next/image'
import Link from 'next/link'
import type { Person } from '@/types'
import { cn } from '@/lib/utils'

interface PersonCardProps {
  person: Person
  className?: string
}

export function PersonCard({ person, className }: PersonCardProps) {
  return (
    <Link
      href={`/people/${person.slug}`}
      className={cn('group block card-base card-hover overflow-hidden', className)}
    >
      <div className="p-5 flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="relative w-28 h-28 rounded-full overflow-hidden mb-4 ring-4 ring-sand-200 group-hover:ring-ocean-200 transition-all duration-300 bg-stone-100">
          <Image
            src={person.photo.src}
            alt={person.photo.alt}
            fill
            className="object-cover object-top img-zoom"
            sizes="112px"
          />
        </div>

        {/* Name */}
        <h3 className="font-serif font-semibold text-charcoal text-lg leading-snug mb-1 group-hover:text-ocean-700 transition-colors">
          {person.name}
        </h3>

        {/* Role */}
        <p className="font-sans text-xs font-medium text-ocean-700 tracking-wide">
          {person.occupation}
        </p>
      </div>
    </Link>
  )
}
