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
      className={cn('group block bg-sand-100 p-2 shadow-sm card-hover', className)}
    >
      <div className="relative overflow-hidden bg-charcoal" style={{ aspectRatio: '3/4' }}>
        <Image
          src={person.photo.src}
          alt={person.photo.alt}
          fill
          className="object-cover object-top img-zoom"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent pt-10 pb-2 px-2 text-center">
          <h3 className="font-serif font-bold text-sand-300 text-xl leading-tight">{person.name}</h3>
          <p className="font-sans text-xs text-white/85">{person.occupation}</p>
        </div>
      </div>
    </Link>
  )
}
