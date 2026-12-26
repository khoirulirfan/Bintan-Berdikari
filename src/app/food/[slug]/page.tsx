import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MapPin } from 'lucide-react'
import { foods } from '@/data/foods'
import type { Metadata } from 'next'
import { cn } from '@/lib/utils'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const food = foods.find((f) => f.slug === params.slug)
  if (!food) return { title: 'Tidak Ditemukan' }
  return {
    title: `${food.name} | Bintan Berdikari`,
    description: food.shortDescription,
    openGraph: {
      title: `${food.name} | Bintan Berdikari`,
      description: food.shortDescription,
      images: food.photo.src.startsWith('[') ? [] : [food.photo.src],
    },
  }
}

export async function generateStaticParams() {
  return foods.map((f) => ({ slug: f.slug }))
}

function safeImgSrc(src: string) {
  return src.startsWith('[') ? 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80' : src
}

export default function FoodDetailPage({ params }: Props) {
  const food = foods.find((f) => f.slug === params.slug)
  if (!food) notFound()

  return (
    <div>
      {/* Hero */}
      <section className="relative" style={{ height: '55vh', minHeight: '400px' }}>
        <Image
          src={safeImgSrc(food.photo.src)}
          alt={food.photo.alt}
          fill className="object-cover"
          priority sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container-editorial">
            <Link href="/food" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white font-sans text-sm mb-4 transition-colors">
              <ArrowLeft size={14} /> Rasa Bintan
            </Link>
            <span className="eyebrow text-sand-300 block mb-2">{food.category}</span>
            <h1 className="font-serif font-bold text-white text-3xl md:text-4xl mb-2">
              {food.name}
            </h1>
            {food.nameLocal && food.nameLocal !== food.name && (
              <p className="font-serif italic text-white/60 text-lg">{food.nameLocal}</p>
            )}
          </div>
        </div>
      </section>

      <div className="container-editorial py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <p className="font-serif text-xl text-charcoal leading-relaxed">
              {food.shortDescription}
            </p>

            {food.story && (
              <div>
                <h2 className="font-serif font-semibold text-charcoal text-xl mb-4">Cerita di balik makanan ini</h2>
                <p className={cn('font-sans text-base text-charcoal-muted leading-[1.8]',
                  food.story.startsWith('[') && 'italic text-charcoal-muted/50')}>
                  {food.story}
                </p>
              </div>
            )}

            {food.culturalContext && (
              <div className="p-6 rounded-2xl bg-sand-50 border-l-4 border-sand-400">
                <p className="eyebrow text-sand-600 mb-2">Konteks Budaya</p>
                <p className={cn('font-sans text-sm text-charcoal-muted leading-relaxed',
                  food.culturalContext.startsWith('[') && 'italic text-charcoal-muted/50')}>
                  {food.culturalContext}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="card-base p-6 space-y-4">
              {food.origin && (
                <div>
                  <p className="eyebrow text-[10px] mb-1">Asal</p>
                  <p className="font-sans text-sm text-charcoal-muted">{food.origin}</p>
                </div>
              )}
              {food.whereToFind && (
                <div>
                  <p className="eyebrow text-[10px] mb-1">Temukan di</p>
                  <p className={cn('font-sans text-sm text-charcoal-muted',
                    food.whereToFind.startsWith('[') && 'italic text-charcoal-muted/50')}>
                    {food.whereToFind}
                  </p>
                </div>
              )}
              {food.ingredients && food.ingredients.length > 0 && (
                <div>
                  <p className="eyebrow text-[10px] mb-2">Bahan utama</p>
                  <ul className="space-y-1">
                    {food.ingredients.map((ing, i) => (
                      <li key={i} className="font-sans text-sm text-charcoal-muted flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-sand-400 flex-shrink-0" />
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <Link href="/food" className="btn-ghost w-full justify-center border border-stone-200">
              ← Kembali ke Rasa Bintan
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
