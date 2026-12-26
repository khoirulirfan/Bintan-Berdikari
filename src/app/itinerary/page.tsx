import Image from 'next/image'
import Link from 'next/link'
import { Clock, MapPin, ArrowRight } from 'lucide-react'
import { itineraries } from '@/data/itineraries'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Itinerari Bintan | Bintan Berdikari',
  description: 'Rencana perjalanan editorial untuk menjelajahi Bintan — bukan paket wisata komersial, tapi inspirasi perjalanan autentik.',
  openGraph: {
    title: 'Itinerari Bintan | Bintan Berdikari',
    description: 'Rencana perjalanan editorial untuk menjelajahi Bintan — bukan paket wisata komersial, tapi inspirasi perjalanan autentik.',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Itinerari Bintan | Bintan Berdikari',
    description: 'Rencana perjalanan editorial untuk menjelajahi Bintan — bukan paket wisata komersial, tapi inspirasi perjalanan autentik.',
  },
}

function safeImgSrc(src: string) {
  return src.startsWith('[') ? 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80' : src
}

export default function ItineraryPage() {
  const published = itineraries.filter((i) => i.status === 'published')
  const drafts = itineraries.filter((i) => i.status === 'draft')

  return (
    <div>
      <section className="bg-white border-b border-stone-100 py-16 md:py-20">
        <div className="container-editorial">
          <p className="eyebrow mb-4">Itinerari Editorial</p>
          <h1 className="font-serif font-bold text-charcoal mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Inspirasi Perjalanan ke Bintan
          </h1>
          <p className="font-sans text-charcoal-muted text-base max-w-2xl leading-relaxed mb-4">
            Itinerari berikut adalah contoh editorial yang disusun sebagai inspirasi perjalanan — bukan paket wisata komersial. Tidak ada afiliasi dengan operator wisata apapun.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand-100 border border-sand-200">
            <span className="text-sand-700 text-xs font-sans font-medium">
              ℹ️ Selalu verifikasi informasi terkini sebelum melakukan perjalanan.
            </span>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-editorial space-y-16">
          {/* Published itineraries */}
          {published.map((itin) => (
            <div key={itin.id} className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              {/* Image */}
              <div className="lg:col-span-2 relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image
                  src={safeImgSrc(itin.coverImage.src)}
                  alt={itin.coverImage.alt}
                  fill className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="font-sans text-xs font-semibold text-ocean-800 flex items-center gap-1.5">
                    <Clock size={11} /> {itin.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-3">
                <p className="eyebrow mb-2">{itin.theme}</p>
                <h2 className="font-serif font-bold text-charcoal text-2xl md:text-3xl mb-2">{itin.title}</h2>
                {itin.subtitle && <p className="font-sans text-charcoal-muted/70 text-sm italic mb-4">{itin.subtitle}</p>}
                <p className="font-sans text-charcoal-muted text-base leading-relaxed mb-6">{itin.description}</p>

                {/* Day breakdown */}
                <div className="space-y-3 mb-6">
                  {itin.days.map((day) => (
                    <div key={day.day} className="border-l-2 border-ocean-200 pl-4">
                      <p className="font-sans text-xs font-semibold text-ocean-600 mb-1">Hari {day.day}: {day.title}</p>
                      <div className="flex flex-wrap gap-2">
                        {day.stops.map((stop, i) => (
                          <span key={i} className="font-sans text-xs text-charcoal-muted bg-stone-100 px-2 py-1 rounded-md">
                            {stop.time ? `${stop.time}: ` : ''}{stop.place}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {itin.highlights && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {itin.highlights.map((h) => (
                      <span key={h} className="px-3 py-1 rounded-full bg-ocean-50 text-ocean-700 text-xs font-sans border border-ocean-100">
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                )}

                <p className="font-sans text-xs text-charcoal-muted/50 italic mb-5">
                  {itin.disclaimer}
                </p>

                <Link
                  href={`/itinerary/${itin.slug}`}
                  className="btn-primary"
                >
                  Lihat Detail Itinerari <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}

          {/* Coming soon drafts */}
          {drafts.length > 0 && (
            <div>
              <p className="eyebrow mb-6">Segera Hadir</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {drafts.map((itin) => (
                  <div key={itin.id} className="p-6 rounded-2xl bg-white border border-stone-100 opacity-70">
                    <span className="placeholder-badge mb-3">Dalam persiapan</span>
                    <h3 className="font-serif font-semibold text-charcoal text-xl mb-2">{itin.title}</h3>
                    <p className="font-sans text-charcoal-muted text-sm">{itin.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
