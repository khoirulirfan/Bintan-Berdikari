import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MapPin } from 'lucide-react'
import { people } from '@/data/people'
import { stories } from '@/data/stories'
import { StoryCard } from '@/components/StoryCard'
import type { Metadata } from 'next'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const person = people.find((p) => p.slug === params.slug)
  if (!person) return { title: 'Tidak Ditemukan' }
  return {
    title: `${person.name} — ${person.occupation}`,
    description: person.shortBio,
  }
}

export async function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }))
}

function safeImgSrc(src: string) {
  return src.startsWith('[') ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80' : src
}

export default function PersonDetailPage({ params }: Props) {
  const person = people.find((p) => p.slug === params.slug)
  if (!person) notFound()

  const related = stories.filter((s) => person.relatedStories?.includes(s.slug))

  return (
    <div>
      <div className="bg-white border-b border-stone-100 py-12">
        <div className="container-editorial">
          <Link href="/people" className="inline-flex items-center gap-1.5 text-charcoal-muted hover:text-charcoal font-sans text-sm mb-8 transition-colors">
            <ArrowLeft size={14} /> Semua Profil
          </Link>

          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Photo */}
            <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-2xl overflow-hidden flex-shrink-0 ring-4 ring-sand-200">
              <Image
                src={safeImgSrc(person.photo.src)}
                alt={person.photo.alt}
                fill className="object-cover object-top"
                sizes="(max-width: 768px) 160px, 224px"
                priority
              />
            </div>

            <div>
              {person.status === 'placeholder' && (
                <span className="placeholder-badge mb-3">Identitas belum dikonfirmasi</span>
              )}
              <h1 className="font-serif font-bold text-charcoal text-3xl md:text-4xl mb-2">
                {person.name}
              </h1>
              <p className="font-sans text-sm font-semibold text-ocean-600 tracking-wide uppercase mb-3">
                {person.occupation}
              </p>
              <div className="flex items-center gap-1.5 text-charcoal-muted/60 font-sans text-sm mb-6">
                <MapPin size={13} />
                <span>{person.village}{person.district ? `, ${person.district}` : ''}</span>
              </div>
              <p className="font-sans text-base text-charcoal-muted leading-relaxed max-w-2xl">
                {person.shortBio}
              </p>
              {person.quote && !person.quote.startsWith('[') && (
                <blockquote className="mt-6 font-serif italic text-lg text-ocean-700 border-l-4 border-ocean-300 pl-5 py-1">
                  "{person.quote}"
                </blockquote>
              )}
            </div>
          </div>
        </div>
      </div>

      {person.fullBio && (
        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="font-serif font-semibold text-charcoal text-2xl mb-6">Cerita Lengkap</h2>
            <p className={person.fullBio.startsWith('[') ? 'font-sans text-charcoal-muted/50 italic' : 'prose-editorial'}>
              {person.fullBio}
            </p>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section bg-white">
          <div className="container-editorial">
            <h2 className="font-serif font-semibold text-charcoal text-2xl mb-8">Cerita terkait</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((s) => <StoryCard key={s.id} story={s} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
