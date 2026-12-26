import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Clock, MapPin, Compass, AlertCircle, CheckCircle2, Calendar, Share2 } from 'lucide-react'
import { itineraries } from '@/data/itineraries'
import { destinations } from '@/data/destinations'
import { DestinationCard } from '@/components/DestinationCard'
import { categoryLabels, categoryColors, cn } from '@/lib/utils'
import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const itin = itineraries.find((i) => i.slug === params.slug)
  if (!itin) return { title: 'Itinerari Tidak Ditemukan' }

  return {
    title: `${itin.title} | Bintan Berdikari`,
    description: itin.description,
    openGraph: {
      title: `${itin.title} | Bintan Berdikari`,
      description: itin.description,
      images: itin.coverImage.src.startsWith('[') ? [] : [itin.coverImage.src],
    },
  }
}

export async function generateStaticParams() {
  return itineraries.map((i) => ({ slug: i.slug }))
}

function safeImgSrc(src: string) {
  return src.startsWith('[')
    ? 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1600&q=85'
    : src
}

export default function ItineraryDetailPage({ params }: Props) {
  const itin = itineraries.find((i) => i.slug === params.slug)
  if (!itin) notFound()

  // Find related destinations based on stops or highlights
  const relatedDestinations = destinations
    .filter((d) =>
      itin.highlights?.some((h) => d.name.toLowerCase().includes(h.toLowerCase())) ||
      itin.days.some((day) =>
        day.stops.some((s) => d.name.toLowerCase().includes(s.place.toLowerCase()))
      )
    )
    .slice(0, 3)

  return (
    <article className="min-h-screen bg-cream">
      {/* Hero Header */}
      <section className="relative h-[55vh] min-h-[420px] flex items-end">
        <Image
          src={safeImgSrc(itin.coverImage.src)}
          alt={itin.coverImage.alt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/20" />

        <div className="container-editorial relative z-10 pb-12 w-full">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/70 font-sans text-sm mb-4">
            <Link
              href="/itinerary"
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft size={14} /> Itinerari
            </Link>
            <span>/</span>
            <span className="text-white/90 truncate">{itin.title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-sans text-xs font-semibold">
              <Clock size={12} /> {itin.duration}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-sand-200/90 text-charcoal font-sans text-xs font-semibold">
              {itin.theme}
            </span>
            {itin.status === 'draft' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/80 text-white font-sans text-xs font-semibold">
                Draft Lapangan
              </span>
            )}
          </div>

          <h1
            className="font-serif font-bold text-white text-balance leading-tight mb-3"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {itin.title}
          </h1>

          {itin.subtitle && (
            <p className="font-serif italic text-white/80 text-lg md:text-xl max-w-2xl">
              {itin.subtitle}
            </p>
          )}
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="section">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Itinerary Details */}
            <div className="lg:col-span-8 space-y-12">
              {/* Intro Narrative */}
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-100 shadow-xs">
                <p className="font-serif text-lg md:text-xl text-charcoal leading-relaxed mb-6 font-medium">
                  {itin.description}
                </p>

                {itin.highlights && itin.highlights.length > 0 && (
                  <div>
                    <h3 className="eyebrow mb-3">Highlight Rute Ini</h3>
                    <div className="flex flex-wrap gap-2">
                      {itin.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ocean-50 text-ocean-800 text-xs font-sans font-medium border border-ocean-100"
                        >
                          <CheckCircle2 size={13} className="text-ocean-600" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Day-by-Day Timeline Breakdown */}
              <div className="space-y-10">
                <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                  <h2 className="font-serif font-bold text-2xl md:text-3xl text-charcoal">
                    Rencana Perjalanan Langkah demi Langkah
                  </h2>
                  <span className="font-sans text-xs text-charcoal-muted uppercase tracking-wider font-semibold">
                    {itin.days.length} {itin.days.length === 1 ? 'Hari' : 'Hari Rute'}
                  </span>
                </div>

                {itin.days.map((day) => (
                  <div
                    key={day.day}
                    className="bg-white rounded-2xl border border-stone-100 overflow-hidden shadow-xs"
                  >
                    {/* Day Header */}
                    <div className="bg-gradient-to-r from-ocean-900 to-ocean-800 text-white p-5 md:p-6 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="text-sand-300 font-sans text-xs uppercase tracking-widest font-semibold block mb-1">
                          Hari ke-{day.day}
                        </span>
                        <h3 className="font-serif font-bold text-xl md:text-2xl text-white">
                          {day.title}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-sans">
                        {day.stops.length} Titik Kunjungan
                      </span>
                    </div>

                    {/* Stops List */}
                    <div className="p-6 md:p-8 space-y-8">
                      {day.stops.map((stop, stopIdx) => (
                        <div key={stopIdx} className="flex gap-4 md:gap-6 relative group">
                          {/* Node & timeline line */}
                          <div className="flex flex-col items-center">
                            <div className="w-9 h-9 rounded-full bg-ocean-100 border-2 border-ocean-600 text-ocean-800 font-sans font-bold text-xs flex items-center justify-center group-hover:bg-ocean-800 group-hover:text-white transition-colors duration-200 shrink-0">
                              {stopIdx + 1}
                            </div>
                            {stopIdx < day.stops.length - 1 && (
                              <div className="w-0.5 flex-1 bg-stone-200 my-2" />
                            )}
                          </div>

                          {/* Stop Content */}
                          <div className="flex-1 pb-4">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              {stop.time && (
                                <span className="font-sans text-xs font-semibold px-2.5 py-0.5 rounded-md bg-stone-100 text-charcoal-muted">
                                  {stop.time}
                                </span>
                              )}
                              {stop.category && (
                                <span
                                  className={cn(
                                    'category-pill text-[11px]',
                                    categoryColors[stop.category] || 'bg-stone-100 text-stone-700'
                                  )}
                                >
                                  {categoryLabels[stop.category] || stop.category}
                                </span>
                              )}
                            </div>

                            <h4 className="font-serif font-bold text-charcoal text-lg md:text-xl mb-2 group-hover:text-ocean-700 transition-colors">
                              {stop.place}
                            </h4>

                            <p className="font-sans text-charcoal-muted text-sm md:text-base leading-relaxed">
                              {stop.description}
                            </p>
                          </div>
                        </div>
                      ))}

                      {day.notes && (
                        <div className="mt-6 p-4 rounded-xl bg-sand-50 border border-sand-200/80 flex items-start gap-3">
                          <AlertCircle size={18} className="text-sand-700 shrink-0 mt-0.5" />
                          <p className="font-sans text-xs md:text-sm text-sand-800 leading-relaxed">
                            <strong className="font-semibold">Catatan Lapangan: </strong>
                            {day.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Disclaimer Banner */}
              <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200/70">
                <div className="flex items-start gap-3">
                  <AlertCircle size={20} className="text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="font-sans font-semibold text-sm text-amber-900">
                      Penting Diketahui Sebelum Berangkat
                    </h4>
                    <p className="font-sans text-xs md:text-sm text-amber-800 leading-relaxed">
                      {itin.disclaimer}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Practical Travel Guide */}
              <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-xs space-y-5">
                <h3 className="font-serif font-bold text-charcoal text-lg">
                  Panduan Perjalanan Praktis
                </h3>

                <div className="space-y-4 font-sans text-sm text-charcoal-muted">
                  <div>
                    <h5 className="font-semibold text-charcoal text-xs uppercase tracking-wider mb-1">
                      Transportasi Lokal
                    </h5>
                    <p className="text-xs leading-relaxed">
                      Bintan memiliki jarak antar wilayah yang cukup luas. Disarankan menyewa sepeda motor atau mobil dari Tanjungpinang atau pelabuhan. Untuk ke Pulau Penyengat, gunakan perahu pompong dari dermaga Tanjungpinang (~15 menit).
                    </p>
                  </div>

                  <div className="border-t border-stone-100 pt-3">
                    <h5 className="font-semibold text-charcoal text-xs uppercase tracking-wider mb-1">
                      Etika & Norma
                    </h5>
                    <p className="text-xs leading-relaxed">
                      Hormati nilai adat Melayu dan Islam setempat. Kenakan pakaian sopan saat mengunjungi tempat bersejarah, masjid, atau perkampungan nelayan.
                    </p>
                  </div>

                  <div className="border-t border-stone-100 pt-3">
                    <h5 className="font-semibold text-charcoal text-xs uppercase tracking-wider mb-1">
                      Waktu Terbaik
                    </h5>
                    <p className="text-xs leading-relaxed">
                      Pagi hari antara pukul 06.30 - 09.30 WIB dan sore menjelang matahari terbenam (16.00 - 18.30 WIB) adalah momen terbaik untuk fotografi dan cuaca nyaman.
                    </p>
                  </div>
                </div>

                <Link
                  href="/map"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-ocean-50 text-ocean-800 hover:bg-ocean-100 font-sans text-xs font-semibold transition-colors"
                >
                  <MapPin size={14} /> Lihat Titik di Peta Interaktif
                </Link>
              </div>

              {/* Related destinations */}
              {relatedDestinations.length > 0 && (
                <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-xs space-y-4">
                  <h3 className="font-serif font-bold text-charcoal text-lg">
                    Destinasi Terkait
                  </h3>
                  <div className="space-y-3">
                    {relatedDestinations.map((dest) => (
                      <Link
                        key={dest.id}
                        href={`/explore/${dest.slug}`}
                        className="group flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50 transition-colors"
                      >
                        <div className="relative w-16 h-14 rounded-lg overflow-hidden shrink-0 bg-stone-100">
                          <Image
                            src={safeImgSrc(dest.heroImage.src)}
                            alt={dest.heroImage.alt}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="64px"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif font-semibold text-charcoal text-sm truncate group-hover:text-ocean-700 transition-colors">
                            {dest.name}
                          </h4>
                          <p className="font-sans text-[11px] text-charcoal-muted truncate">
                            {dest.district}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Back to All Itineraries */}
              <div className="text-center pt-2">
                <Link
                  href="/itinerary"
                  className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-ocean-700 hover:text-ocean-900 transition-colors"
                >
                  <ArrowLeft size={16} /> Lihat Semua Rekomendasi Itinerari
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </article>
  )
}
