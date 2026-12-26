import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, MapPin, Calendar, Users, HeartHandshake, Compass, AlertCircle, Sparkles } from 'lucide-react'
import { journalEntries } from '@/data/journal'
import { Timeline } from '@/components/Timeline'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Jurnal KKN | Bintan Berdikari — Catatan Lapangan & Refleksi',
  description:
    'Catatan perjalanan, metodologi observasi, dan refleksi tim mahasiswa KKN selama berinteraksi dengan komunitas dan alam Pulau Bintan.',
  openGraph: {
    title: 'Jurnal KKN | Bintan Berdikari — Catatan Lapangan & Refleksi',
    description:
      'Catatan perjalanan, metodologi observasi, dan refleksi tim mahasiswa KKN selama berinteraksi dengan komunitas dan alam Pulau Bintan.',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jurnal KKN | Bintan Berdikari — Catatan Lapangan & Refleksi',
    description:
      'Catatan perjalanan, metodologi observasi, dan refleksi tim mahasiswa KKN selama berinteraksi dengan komunitas dan alam Pulau Bintan.',
  },
}

function safeImgSrc(src?: string) {
  if (!src || src.startsWith('[')) {
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=85'
  }
  return src
}

export default function JurnalKKNPage() {
  const publishedEntries = journalEntries.filter((e) => e.status === 'published')
  const placeholderEntries = journalEntries.filter((e) => e.status === 'placeholder')

  return (
    <div className="min-h-screen bg-cream">
      {/* Editorial Header */}
      <section className="bg-white border-b border-stone-200/70 py-16 md:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <span className="eyebrow mb-3 block">Catatan Lapangan & Proses Riset</span>
            <h1
              className="font-serif font-bold text-charcoal leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
            >
              Jurnal Refleksi: Belajar dari Tanah dan Laut Bintan
            </h1>
            <p className="font-sans text-charcoal-muted text-base md:text-lg leading-relaxed mb-6">
              Platform <em>Senandung Bintan</em> berakar dari program Kuliah Kerja Nyata (KKN). Halaman ini merekam perjalanan intelektual dan emosional tim — bukan sekadar arsip kegiatan, melainkan ruang refleksi jujur tentang pertemuan dengan masyarakat pesisir, perajin, pedagang, dan warisan budaya yang mereka jaga.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ocean-50 border border-ocean-100 text-ocean-800 text-xs font-sans font-medium">
                <Users size={13} /> Tim KKN Pengabdian Masyarakat
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-100 border border-sand-200 text-charcoal-muted text-xs font-sans font-medium">
                <MapPin size={13} /> Kabupaten Bintan, Kepri
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-sans font-medium">
                <Sparkles size={13} /> Pendekatan Partisipatif & Etis
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology & Ethical Commitments */}
      <section className="py-12 bg-stone-50 border-b border-stone-200/60">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-ocean-50 text-ocean-700 flex items-center justify-center mb-4">
                <Compass size={20} />
              </div>
              <h3 className="font-serif font-bold text-charcoal text-lg mb-2">
                1. Observasi Berakar
              </h3>
              <p className="font-sans text-xs md:text-sm text-charcoal-muted leading-relaxed">
                Kami hadir bukan sebagai turis konsumtif, tetapi pendengar. Setiap cerita diperoleh lewat percakapan mendalam dan izin terbuka dari narasumber lokal.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-sand-100 text-sand-800 flex items-center justify-center mb-4">
                <HeartHandshake size={20} />
              </div>
              <h3 className="font-serif font-bold text-charcoal text-lg mb-2">
                2. Menghargai Privasi & Kedaulatan
              </h3>
              <p className="font-sans text-xs md:text-sm text-charcoal-muted leading-relaxed">
                Data personal dan profil masyarakat yang dipublikasikan telah diverifikasi. Profil yang belum melalui proses konfirmasi ditandai secara transparan.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-mangrove-50 text-mangrove-700 flex items-center justify-center mb-4">
                <BookOpen size={20} />
              </div>
              <h3 className="font-serif font-bold text-charcoal text-lg mb-2">
                3. Dampak Berkelanjutan
              </h3>
              <p className="font-sans text-xs md:text-sm text-charcoal-muted leading-relaxed">
                Platform ini ditujukan sebagai aset publik jangka panjang untuk mengenalkan UMKM lokal, pelestarian lingkungan, dan warisan kebudayaan Melayu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Journal Timeline & Stories */}
      <section className="section">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Timeline List */}
            <div className="lg:col-span-8 space-y-12">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="font-serif font-bold text-2xl md:text-3xl text-charcoal">
                  Kronik Pengamatan & Catatan Lapangan
                </h2>
                <p className="font-sans text-sm text-charcoal-muted mt-1">
                  Urutan perjalanan observasi tim dari hari-hari awal kedatangan hingga tahap refleksi.
                </p>
              </div>

              {/* Journal Entries List */}
              <div className="space-y-10">
                {journalEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs hover:border-ocean-300 transition-colors"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                      {/* Photo preview if present */}
                      <div className="md:col-span-5 relative min-h-[220px] bg-stone-100">
                        <Image
                          src={safeImgSrc(entry.photo?.src)}
                          alt={entry.photo?.alt || entry.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 40vw"
                        />
                        <div className="absolute top-3 left-3 bg-charcoal/80 backdrop-blur-xs text-white text-[11px] font-sans font-medium px-2.5 py-1 rounded-full">
                          Hari ke-{entry.dayNumber}
                        </div>
                        {entry.status === 'placeholder' && (
                          <div className="absolute bottom-3 left-3 bg-amber-500/90 backdrop-blur-xs text-white text-[10px] font-sans font-semibold px-2.5 py-1 rounded-md">
                            Catatan Lapangan Dalam Proses
                          </div>
                        )}
                      </div>

                      {/* Text content */}
                      <div className="md:col-span-7 p-6 md:p-7 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <span className="font-sans text-xs text-charcoal-muted font-medium flex items-center gap-1">
                              <Calendar size={12} /> {entry.date}
                            </span>
                            {entry.location && (
                              <span className="font-sans text-xs text-ocean-700 bg-ocean-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                                <MapPin size={11} /> {entry.location}
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif font-bold text-charcoal text-xl md:text-2xl mb-3 leading-snug">
                            {entry.title}
                          </h3>

                          <p className="font-sans text-sm text-charcoal-muted/90 leading-relaxed mb-4">
                            {entry.excerpt}
                          </p>

                          <div className="space-y-2 mb-4 bg-stone-50 p-3.5 rounded-xl border border-stone-100">
                            {entry.content.map((block, idx) => (
                              <p key={idx} className="font-sans text-xs text-charcoal-muted italic leading-relaxed">
                                {block.text}
                              </p>
                            ))}
                          </div>
                        </div>

                        {entry.tags && entry.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
                            {entry.tags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="text-[11px] font-sans px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Transparent Data Note */}
              <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-4">
                <AlertCircle size={22} className="text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-sm text-amber-900">
                    Transparansi Status Data KKN
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-amber-800 leading-relaxed">
                    Bagian catatan dengan tanda kurung siku <code className="bg-amber-100 px-1 py-0.5 rounded text-amber-900 font-mono text-xs">[ ... ]</code> merupakan placeholder terstruktur yang disiapkan untuk diintegrasikan secara berkala bersama hasil transkripsi wawancara dan kurasi foto resmi tim di lapangan.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Quick Timeline Component */}
              <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs">
                <h3 className="font-serif font-bold text-charcoal text-lg mb-4">
                  Ikhtisar Hari Observasi
                </h3>
                <Timeline entries={journalEntries} />
              </div>

              {/* Research Pillars */}
              <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs space-y-4">
                <h3 className="font-serif font-bold text-charcoal text-lg">
                  Fokus Pengabdian KKN
                </h3>

                <div className="space-y-3 font-sans text-xs text-charcoal-muted">
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                    <strong className="text-charcoal block mb-1">1. Digital Storytelling</strong>
                    Membangun narasi digital yang mengangkat keunikan lokal tanpa terjebak glorifikasi atau simplifikasi wisata instan.
                  </div>

                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                    <strong className="text-charcoal block mb-1">2. Pemetaan Potensi UMKM</strong>
                    Mendokumentasikan pelaku usaha kuliner dan kerajinan lokal agar mudah ditemukan dan dipahami nilai budayanya.
                  </div>

                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                    <strong className="text-charcoal block mb-1">3. Edukasi Wisata Bertanggung Jawab</strong>
                    Mengajak wisatawan menjaga kelestarian terumbu karang, mangrove, dan menghormati norma masyarakat Melayu.
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/about"
                    className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-ocean-800 text-white hover:bg-ocean-900 font-sans text-xs font-semibold transition-colors"
                  >
                    Selengkapnya Tentang Proyek Ini
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
