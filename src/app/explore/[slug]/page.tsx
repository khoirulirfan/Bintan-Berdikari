import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ArrowLeft, Leaf, AlertTriangle, Users, Utensils, Navigation } from 'lucide-react'
import { destinations } from '@/data/destinations'
import { stories } from '@/data/stories'
import { ImageGallery } from '@/components/ImageGallery'
import { StoryCard } from '@/components/StoryCard'
import { categoryLabels, categoryColors } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dest = destinations.find((d) => d.slug === params.slug)
  if (!dest) return { title: 'Tidak Ditemukan' }
  return {
    title: dest.name,
    description: dest.shortDescription,
    openGraph: {
      title: `${dest.name} | Bintan Berdikari`,
      description: dest.shortDescription,
      images: dest.heroImage.src.startsWith('[') ? [] : [dest.heroImage.src],
    },
  }
}

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }))
}

function safeImgSrc(src: string) {
  return src.startsWith('[') ? 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1920&q=85' : src
}

export default function DestinationDetailPage({ params }: Props) {
  const dest = destinations.find((d) => d.slug === params.slug)
  if (!dest) notFound()

  const related = stories.filter((s) => dest.relatedStories?.includes(s.slug) && s.status === 'published')

  return (
    <div>
      {/* Hero */}
      <section className="relative" style={{ height: '70vh', minHeight: '500px' }}>
        <Image
          src={safeImgSrc(dest.heroImage.src)}
          alt={dest.heroImage.alt}
          fill className="object-cover"
          priority sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container-editorial">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/60 font-sans text-sm mb-4">
              <Link href="/explore" className="hover:text-white transition-colors flex items-center gap-1">
                <ArrowLeft size={14} /> Jelajahi
              </Link>
              <span>/</span>
              <span className="text-white/80">{dest.name}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {dest.category.map((cat) => (
                <span key={cat} className={cn('category-pill', categoryColors[cat] || 'bg-ocean-100 text-ocean-800')}>
                  {categoryLabels[cat] || cat}
                </span>
              ))}
            </div>
            <h1 className="font-serif font-bold text-white mb-3 text-balance"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
              {dest.name}
            </h1>
            <div className="flex items-center gap-2 text-white/70 font-sans text-sm">
              <MapPin size={14} />
              <span>{dest.village ? `${dest.village}, ` : ''}{dest.district}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container-editorial py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main */}
          <div className="lg:col-span-2 space-y-10">
            {/* Status badge */}
            {dest.status === 'placeholder' && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-sand-50 border border-sand-200">
                <AlertTriangle size={18} className="text-sand-600 flex-shrink-0 mt-0.5" />
                <p className="font-sans text-sm text-sand-700">
                  <strong>Konten dalam pengembangan.</strong> Informasi detail tentang tempat ini sedang dikumpulkan selama program KKN. Konten akan diperbarui saat dokumentasi lapangan selesai.
                </p>
              </div>
            )}

            {/* Short description */}
            <div>
              <p className="font-serif text-xl text-charcoal leading-relaxed">
                {dest.shortDescription}
              </p>
            </div>

            {/* Description */}
            {dest.description && (
              <div className="prose-editorial">
                <p>{dest.description}</p>
              </div>
            )}

            {/* Why it matters */}
            {dest.whyItMatters && (
              <div className="p-6 rounded-2xl bg-ocean-50 border-l-4 border-ocean-400">
                <p className="eyebrow text-ocean-600 mb-2">Mengapa tempat ini penting</p>
                <p className="font-sans text-charcoal-muted leading-relaxed">{dest.whyItMatters}</p>
              </div>
            )}

            {/* Local story */}
            {dest.story && (
              <div>
                <h2 className="font-serif font-semibold text-charcoal text-xl mb-4">Cerita Lokal</h2>
                <p className="prose-editorial">{dest.story}</p>
              </div>
            )}

            {/* Activities */}
            {dest.activities && dest.activities.length > 0 && (
              <div>
                <h2 className="font-serif font-semibold text-charcoal text-xl mb-4 flex items-center gap-2">
                  <Navigation size={18} className="text-ocean-600" />
                  Yang bisa dilakukan di sini
                </h2>
                <ul className="space-y-2">
                  {dest.activities.map((act, i) => (
                    <li key={i} className={cn('flex items-start gap-3 font-sans text-sm', act.startsWith('[') ? 'text-charcoal-muted/50 italic' : 'text-charcoal-muted')}>
                      <span className="w-1.5 h-1.5 rounded-full bg-ocean-400 flex-shrink-0 mt-2" />
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Gallery */}
            {dest.gallery.length > 0 && (
              <div>
                <h2 className="font-serif font-semibold text-charcoal text-xl mb-4">Galeri Foto</h2>
                <ImageGallery images={dest.gallery} />
                {dest.gallery.some(img => img.isPending) && (
                  <p className="text-xs text-charcoal-muted/50 font-sans italic mt-2">
                    * Beberapa foto masih dalam proses dokumentasi lapangan.
                  </p>
                )}
              </div>
            )}

            {/* Community */}
            {dest.community && (
              <div>
                <h2 className="font-serif font-semibold text-charcoal text-xl mb-3 flex items-center gap-2">
                  <Users size={18} className="text-ocean-600" />
                  Koneksi Komunitas
                </h2>
                <p className={cn('font-sans text-sm leading-relaxed', dest.community.startsWith('[') ? 'text-charcoal-muted/50 italic' : 'text-charcoal-muted')}>
                  {dest.community}
                </p>
              </div>
            )}

            {/* Related stories */}
            {related.length > 0 && (
              <div>
                <h2 className="font-serif font-semibold text-charcoal text-xl mb-6">Cerita Terkait</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {related.map((s) => <StoryCard key={s.id} story={s} />)}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick info card */}
            <div className="card-base p-6 space-y-4">
              <h3 className="font-serif font-semibold text-charcoal text-base">Informasi Kunjungan</h3>

              {dest.bestTimeToVisit && (
                <div>
                  <p className="eyebrow text-[10px] mb-1">Waktu terbaik</p>
                  <p className="font-sans text-sm text-charcoal-muted">{dest.bestTimeToVisit}</p>
                </div>
              )}
              {dest.gettingThere && (
                <div>
                  <p className="eyebrow text-[10px] mb-1">Cara menuju</p>
                  <p className="font-sans text-sm text-charcoal-muted">{dest.gettingThere}</p>
                </div>
              )}
              {dest.coordinates && (
                <div>
                  <p className="eyebrow text-[10px] mb-1">Koordinat</p>
                  <p className="font-sans text-xs text-charcoal-muted/70 font-mono">
                    {dest.coordinates.lat.toFixed(4)}, {dest.coordinates.lng.toFixed(4)}
                    {dest.coordinates.isPlaceholder && (
                      <span className="font-sans text-[10px] text-sand-500 ml-1 italic not-italic">(perkiraan)</span>
                    )}
                  </p>
                </div>
              )}

              <Link href="/map" className="btn-primary w-full justify-center text-sm">
                <MapPin size={14} /> Lihat di Peta
              </Link>
            </div>

            {/* Local food */}
            {dest.localFoodNearby && dest.localFoodNearby.length > 0 && (
              <div className="card-base p-6">
                <h3 className="font-serif font-semibold text-charcoal text-base mb-4 flex items-center gap-2">
                  <Utensils size={15} className="text-ocean-600" />
                  Kuliner di sekitar ini
                </h3>
                <ul className="space-y-2">
                  {dest.localFoodNearby.map((f, i) => (
                    <li key={i} className="font-sans text-sm text-charcoal-muted flex items-center gap-2">
                      <span className="text-base">🍽</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sustainability */}
            {dest.sustainabilityNotes && (
              <div className="p-5 rounded-2xl bg-mangrove-50 border border-mangrove-200">
                <h3 className="font-serif font-semibold text-mangrove-800 text-sm mb-2 flex items-center gap-2">
                  <Leaf size={14} /> Catatan Lingkungan & Budaya
                </h3>
                <p className="font-sans text-xs text-mangrove-700 leading-relaxed">
                  {dest.sustainabilityNotes}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
