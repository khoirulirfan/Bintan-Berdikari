import Image from 'next/image'
import Link from 'next/link'
import {
  Compass,
  Heart,
  ShieldAlert,
  Sparkles,
  BookOpen,
  Users,
  Leaf,
  Mail,
  ArrowRight,
  CheckCircle2,
  ExternalLink
} from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tentang Bintan Berdikari — KKN PPM UGM 2027',
  description:
    'Mengenal latar belakang, visi, dan komitmen independen Bintan Berdikari sebagai platform arsip budaya dan digital storytelling Kabupaten Bintan.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative bg-ocean-950 text-white py-20 md:py-32 overflow-hidden">
        {/* Background ambient pattern */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#4a9b8e_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="container-editorial relative z-10">
          <div className="max-w-3xl">
            <span className="eyebrow text-sand-300 mb-4 block">Filosofi & Latar Belakang</span>
            <h1
              className="font-serif font-bold text-white leading-[1.08] mb-6 tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.25rem)' }}
            >
              “Bintan bukan sekadar tempat untuk dikunjungi, tetapi ruang untuk dipahami.”
            </h1>
            <p className="font-sans text-stone-300 text-lg md:text-xl leading-relaxed mb-8 font-light">
              <strong>Bintan Berdikari</strong> adalah inisiatif independen yang memadukan majalah digital perjalanan dengan arsip kebudayaan lokal. Kami mendokumentasikan lanskap, manusia, kuliner, dan kearifan hidup yang sering luput dari brosur wisata komersial.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-sans font-medium text-stone-300">
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20">
                Stories · People · Places
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20">
                Inisiatif KKN Mahasiswa
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-sand-200/20 text-sand-200 border border-sand-300/30">
                Non-Komersial & Independen
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Clear Independence & Disclaimer Statement */}
      <section className="bg-sand-100/70 border-b border-sand-200/80 py-8">
        <div className="container-editorial">
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-sand-200 shadow-xs">
            <ShieldAlert size={24} className="text-sand-800 shrink-0 mt-0.5" />
            <div className="space-y-1.5 font-sans text-xs md:text-sm text-charcoal">
              <strong className="font-semibold text-charcoal block text-base font-serif">
                Pernyataan Status & Transparansi Platform
              </strong>
              <p className="text-charcoal-muted leading-relaxed">
                Website ini <strong>bukan</strong> situs resmi pemerintah Kabupaten Bintan maupun agen pemesanan wisata komersial (OTA). Platform ini dikembangkan sebagai karya dokumentasi pengabdian masyarakat (KKN) dengan komitmen keterbukaan informasi, verifikasi data langsung di lapangan, serta penghormatan penuh terhadap hak cipta dan privasi masyarakat lokal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Values */}
      <section className="section">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow mb-2 block">Prinsip Kerja Kami</span>
            <h2 className="font-serif font-bold text-charcoal text-3xl md:text-4xl mb-4">
              Empat Pilar Bintan Berdikari
            </h2>
            <p className="font-sans text-charcoal-muted text-base leading-relaxed">
              Setiap artikel, kurasi foto, dan titik peta yang dihadirkan diukur berdasarkan komitmen etis berikut:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-ocean-50 text-ocean-700 flex items-center justify-center mb-5">
                  <BookOpen size={24} />
                </div>
                <h3 className="font-serif font-bold text-charcoal text-xl mb-3">
                  Penceritaan Otentik
                </h3>
                <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
                  Menghadirkan suara nyata dari nelayan, pedagang, budayawan, dan generasi muda Bintan tanpa rekayasa sensasionalisme.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-mangrove-50 text-mangrove-700 flex items-center justify-center mb-5">
                  <Leaf size={24} />
                </div>
                <h3 className="font-serif font-bold text-charcoal text-xl mb-3">
                  Ekologi & Keberlanjutan
                </h3>
                <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
                  Mendorong wisata bertanggung jawab yang melindungi ekosistem pesisir, hutan mangrove, dan terumbu karang dari dampak over-tourism.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-sand-100 text-sand-800 flex items-center justify-center mb-5">
                  <Sparkles size={24} />
                </div>
                <h3 className="font-serif font-bold text-charcoal text-xl mb-3">
                  Dukungan untuk UMKM
                </h3>
                <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
                  Membantu usaha mikro lokal mendapat sorotan layak agar perputaran ekonomi wisata benar-benar dirasakan oleh warga tempatan.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-seafoam-50 text-seafoam-700 flex items-center justify-center mb-5">
                  <Users size={24} />
                </div>
                <h3 className="font-serif font-bold text-charcoal text-xl mb-3">
                  Etika & Persetujuan
                </h3>
                <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
                  Setiap foto dan wawancara personal mengedepankan asas informed consent, menghormati privasi dan martabat komunitas setempat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience & Why Bintan Matters */}
      <section className="py-16 bg-stone-100 border-y border-stone-200/70">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=1200&q=85"
                alt="Perahu nelayan tradisional Bintan di pesisir Kepulauan Riau"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white font-sans text-xs">
                Dokumentasi tradisi kelautan dan denyut hidup masyarakat pesisir Bintan.
              </div>
            </div>

            <div className="space-y-6">
              <span className="eyebrow block">Untuk Siapa Platform Ini Dibuat?</span>
              <h2 className="font-serif font-bold text-charcoal text-3xl md:text-4xl">
                Menghubungkan Pembaca dengan Jiwa Bintan
              </h2>
              <p className="font-sans text-charcoal-muted text-base leading-relaxed">
                Selama ini banyak orang hanya mengenal Bintan dari sudut resor eksklusif atau sekadar transit pelabuhan. Kami ingin mengubah persepsi tersebut:
              </p>

              <ul className="space-y-3 font-sans text-sm text-charcoal">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-ocean-700 shrink-0 mt-0.5" />
                  <span><strong>Pelancong Nusantara:</strong> Menemukan sisi budaya Melayu, sejarah kerajaan maritim, dan kuliner autentik yang kaya rasa.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-ocean-700 shrink-0 mt-0.5" />
                  <span><strong>Wisatawan Internasional:</strong> Panduan berwawasan lokal yang menghargai keberlanjutan dan keaslian ekosistem pulau.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-ocean-700 shrink-0 mt-0.5" />
                  <span><strong>Generasi Muda & Komunitas:</strong> Ruang dialog kebudayaan untuk belajar sastra Gurindam 12, aksara Jawi, dan tradisi bahari.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-ocean-700 shrink-0 mt-0.5" />
                  <span><strong>Peneliti & Pelajar:</strong> Basis data awal mengenai pemetaan potensi kampung pesisir dan UMKM kreatif.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Collaboration & Contact */}
      <section className="section">
        <div className="container-editorial">
          <div className="bg-white rounded-3xl p-8 md:p-14 border border-stone-200/80 shadow-sm max-w-4xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="eyebrow mb-2 block">Keterbukaan & Kolaborasi</span>
              <h2 className="font-serif font-bold text-charcoal text-2xl md:text-3xl mb-3">
                Punya Cerita atau Koreksi Informasi?
              </h2>
              <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
                Platform ini adalah karya hidup yang terbuka untuk koreksi, pelengkap sejarah dari sesepuh lokal, maupun rekomendasi UMKM yang layak diangkat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-cream border border-stone-200/60 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif font-bold text-charcoal text-lg mb-2">
                    Koreksi & Verifikasi Data
                  </h4>
                  <p className="font-sans text-xs text-charcoal-muted leading-relaxed mb-4">
                    Jika ada ejaan nama tempat, silsilah sejarah, atau narasi yang kurang akurat, beri tahu kami agar dapat segera diperbarui.
                  </p>
                </div>
                <span className="font-sans text-xs font-semibold text-ocean-700">
                  [EMAIL_ADDRESS]
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-cream border border-stone-200/60 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif font-bold text-charcoal text-lg mb-2">
                    Kontribusi Cerita & UMKM
                  </h4>
                  <p className="font-sans text-xs text-charcoal-muted leading-relaxed mb-4">
                    Masyarakat atau komunitas lokal yang ingin berbagi kisah kerajinan, kuliner khas, atau inisiatif lingkungan dapat terhubung bersama kami.
                  </p>
                </div>
                <Link
                  href="/jurnal-kkn"
                  className="font-sans text-xs font-semibold text-ocean-700 hover:text-ocean-900 inline-flex items-center gap-1"
                >
                  Pelajari Metodologi Riset KKN <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-charcoal-muted">
              <p>© 2026 Bintan Berdikari. Dikembangkan dengan cinta untuk Kepulauan Riau.</p>
              <div className="flex gap-4">
                <Link href="/explore" className="hover:text-charcoal transition-colors">Jelajahi</Link>
                <Link href="/stories" className="hover:text-charcoal transition-colors">Cerita</Link>
                <Link href="/map" className="hover:text-charcoal transition-colors">Peta</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
