import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { StoryCard } from '@/components/StoryCard'
import { DestinationCard } from '@/components/DestinationCard'
import { PersonCard } from '@/components/PersonCard'
import { stories } from '@/data/stories'
import { destinations } from '@/data/destinations'
import { people } from '@/data/people'
import { foods } from '@/data/foods'

export const metadata: Metadata = {
  title: 'Bintan Berdikari — KKN PPM UGM 2027',
  description:
    'Jelajahi Bintan melalui cerita, manusia, dan tempatnya. Platform digital storytelling dan penemuan lokal Kabupaten Bintan, Kepulauan Riau.',
}

const categories = [
  {
    id: 'alam',
    label: 'Alam',
    desc: 'Pantai, laut, mangrove, dan ekosistem pesisir Bintan yang masih terjaga.',
    href: '/explore?category=alam',
    color: 'bg-ocean-50 border-ocean-200 text-ocean-800 hover:bg-ocean-100',
  },
  {
    id: 'budaya',
    label: 'Budaya',
    desc: 'Tradisi Melayu, seni, adat, dan warisan budaya yang hidup di Bintan.',
    href: '/explore?category=budaya',
    color: 'bg-ocean-50 border-ocean-200 text-ocean-800 hover:bg-ocean-100',
  },
  {
    id: 'kuliner',
    label: 'Kuliner',
    desc: 'Gonggong, lempah kuning, otak-otak, dan cita rasa Kepulauan Riau.',
    href: '/food',
    color: 'bg-sand-50 border-sand-200 text-sand-800 hover:bg-sand-100',
  },
  {
    id: 'masyarakat',
    label: 'Masyarakat',
    desc: 'Nelayan, pengrajin, pedagang, dan manusia-manusia yang membentuk Bintan.',
    href: '/people',
    color: 'bg-ocean-50 border-ocean-200 text-ocean-800 hover:bg-ocean-100',
  },
  {
    id: 'umkm',
    label: 'UMKM',
    desc: 'Usaha lokal kecil dan menengah yang menjadi tulang punggung ekonomi Bintan.',
    href: '/explore?category=umkm',
    color: 'bg-sand-50 border-sand-200 text-sand-800 hover:bg-sand-100',
  },
]

const responsibleTravelTips = [
  { title: 'Hormati Budaya Lokal', desc: 'Pelajari adat dan tradisi setempat sebelum berkunjung. Berpakaianlah sopan di tempat ibadah dan acara adat.' },
  { title: 'Jaga Kebersihan Pantai', desc: 'Bawa pulang sampahmu. Gunakan tempat sampah yang tersedia dan hindari plastik sekali pakai.' },
  { title: 'Dukung UMKM Lokal', desc: 'Belilah produk dan makanan dari pedagang lokal. Uang yang kamu keluarkan langsung membantu masyarakat setempat.' },
  { title: 'Hormati Komunitas', desc: 'Minta izin sebelum memotret. Hargai privasi warga dan jangan masuk ke area yang tidak diperbolehkan.' },
  { title: 'Lindungi Ekosistem Laut', desc: 'Jangan menyentuh atau mengambil terumbu karang. Gunakan sunscreen yang ramah laut.' },
]

export default function HomePage() {
  const featuredStories = stories.filter((s) => s.status === 'published').slice(0, 3)
  const featuredDests = destinations.filter((d) => d.status === 'published').slice(0, 3)
  const featuredPeople = people.slice(0, 4)
  const featuredFoods = foods.filter((f) => f.status === 'published').slice(0, 3)

  return (
    <div className="-mt-[72px] overflow-x-clip">
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex items-end pb-16 md:pb-24 overflow-hidden" aria-label="Hero">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=2000&q=85"
            alt="Pemandangan pesisir Bintan — pantai dengan pohon ketapang dan laut biru"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Cinematic gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-charcoal/10 to-charcoal/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 to-transparent" />
        </div>

        <Image src="/images/element/kapal bintan 8.png" alt="" width={460} height={460}
          className="hidden lg:block absolute right-8 bottom-8 z-10 pointer-events-none" />

        <div className="relative z-10 container-editorial w-full">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <p className="font-sans text-xs font-semibold tracking-[0.25em] uppercase text-white/70 mb-5 animate-fade-up">
              Kabupaten Bintan · Kepulauan Riau · Indonesia
            </p>

            {/* Headline */}
            <h1 className="font-serif font-bold text-white leading-[1.06] tracking-[-0.02em] mb-6 animate-fade-up delay-100"
              style={{ fontSize: 'clamp(2.5rem, 6.5vw, 5.25rem)' }}>
              Bintan, lebih dekat dari yang kamu bayangkan.
            </h1>

            {/* Subheadline */}
            <p className="font-sans text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl animate-fade-up delay-200">
              Menemukan pesisir, budaya, cerita, dan kehidupan masyarakat di balik Pulau Bintan.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-up delay-300">
              <Link
                href="/explore"
                id="cta-jelajahi"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full
                           bg-white text-charcoal font-sans font-semibold text-sm
                           transition-all duration-200 hover:bg-sand-100 hover:shadow-xl hover:-translate-y-0.5"
              >
                Jelajahi Bintan
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/stories"
                id="cta-baca-cerita"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full
                           border-2 border-white/60 text-white font-sans font-semibold text-sm
                           transition-all duration-200 hover:border-white hover:bg-white/10 hover:-translate-y-0.5"
              >
                Baca Ceritanya
              </Link>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-[-3.5rem] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up delay-500">
            <ChevronDown size={20} className="text-white/60 animate-bounce" />
          </div>
        </div>
      </section>

      <div className="ribbon -mt-8 relative z-10" aria-hidden="true" />

      {/* ─── INTRO ────────────────────────────────────────────────────────── */}
      <section className="section bg-cream" aria-labelledby="intro-heading">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="eyebrow mb-4">Lebih dari sekadar destinasi</p>
              <h2 id="intro-heading" className="heading-section text-charcoal mb-6">
                Bintan menyimpan lebih banyak dari yang terlihat dari permukaan.
              </h2>
              <div className="space-y-4 text-body">
                <p>
                  Banyak orang mengenal Bintan sebagai pulau resort eksklusif dengan pasir putih dan laguna biru. Tapi ada Bintan yang lain — yang tersembunyi di balik pohon-pohon ketapang, di balik perahu-perahu nelayan, di balik aroma gonggong yang mengepul di warung pesisir.
                </p>
                <p>
                  Ada hutan mangrove yang menjadi pelindung pantai, desa-desa yang menyimpan tradisi Melayu berabad-abad, UMKM lokal yang berjuang mempertahankan cita rasa asli, dan manusia-manusia yang hidupnya terjalin dengan laut dan tanah ini.
                </p>
                <p className="font-medium text-charcoal">
                  Bintan Berdikari hadir untuk menceritakan mereka semua.
                </p>
              </div>
              <Link href="/about" className="btn-secondary mt-8 self-start">
                Tentang Proyek Ini
              </Link>
            </div>

            {/* Photo collage */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <Image
                  src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80"
                  alt="Kawasan mangrove Bintan"
                  fill className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-col gap-3">
                <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <Image
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80"
                    alt="Kuliner gonggong khas Kepulauan Riau"
                    fill className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <Image
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80"
                    alt="Pantai alami Bintan"
                    fill className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BEYOND THE RESORT ─────────────────────────────────────────────── */}
      <section className="section bg-white" aria-labelledby="beyond-heading">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Beyond the Resort"
            title="Lima dimensi Bintan yang menunggu untuk dijelajahi"
            subtitle="Bintan bukan hanya pasir dan laut. Ini adalah ekosistem kehidupan yang kompleks dan kaya."
            align="center"
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" id="beyond-heading">
            {categories.map((cat, idx) => (
              <Link
                key={cat.id}
                href={cat.href}
                className={`group p-6 rounded-2xl border transition-all duration-300 card-hover ${cat.color}`}
              >
                <span className="font-sans text-xs font-semibold tracking-widest opacity-60 block mb-4">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif font-bold text-lg mb-2">{cat.label}</h3>
                <p className="font-sans text-sm leading-relaxed opacity-80">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED STORIES ──────────────────────────────────────────────── */}
      <section className="section bg-cream" aria-labelledby="stories-heading">
        <div className="container-editorial">
          <div className="flex items-end justify-between mb-10">
            <SectionHeading
              eyebrow="Cerita Pilihan"
              title="Narasi yang mengalir dari Bintan"
              id="stories-heading"
            />
            <Link href="/stories" className="hidden sm:flex items-center gap-2 text-ocean-700 font-sans text-sm font-medium hover:gap-3 transition-all duration-200">
              Semua cerita <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>

          <div className="sm:hidden mt-6">
            <Link href="/stories" className="btn-secondary w-full justify-center">
              Semua cerita <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── EXPLORE BINTAN (map preview) ──────────────────────────────────── */}
      <section className="section bg-ocean-950 text-white" aria-labelledby="map-heading">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-sans text-xs font-semibold tracking-[0.25em] uppercase text-ocean-400 mb-4">
                Peta Interaktif
              </p>
              <h2 id="map-heading" className="font-serif font-bold text-white leading-tight mb-6"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
                Jelajahi Bintan dari satu peta
              </h2>
              <p className="font-sans text-white/70 leading-relaxed mb-8 text-base">
                Temukan pantai, desa, situs budaya, warung kuliner, dan tempat-tempat tersembunyi di seluruh penjuru Bintan — semua dalam satu peta interaktif.
              </p>
              <div className="space-y-3 mb-8">
                {['Pantai & Alam', 'Desa & Komunitas', 'Kuliner Lokal', 'Warisan Budaya', 'UMKM & Ekowisata'].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white/80 font-sans text-sm">
                    <div className="w-2 h-2 rounded-full bg-ocean-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/map" className="btn-primary bg-ocean-500 hover:bg-ocean-400">
                Buka Peta <MapPin size={15} />
              </Link>
            </div>

            {/* Map preview mockup */}
            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <Image
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1000&q=80"
                alt="Peta wilayah Bintan dan Kepulauan Riau"
                fill className="object-cover opacity-70"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-ocean-900/60 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20
                                  flex items-center justify-center mx-auto mb-3">
                    <MapPin size={28} className="text-white" />
                  </div>
                  <p className="text-white font-sans text-sm">Buka peta interaktif</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MEET THE PEOPLE ───────────────────────────────────────────────── */}
      <section className="section bg-white" aria-labelledby="people-heading">
        <div className="container-editorial">
          <div className="flex items-end justify-between mb-10">
            <SectionHeading
              eyebrow="Manusia Bintan"
              title="Mengenal tim di balik Bintan Berdikari"
              subtitle="25 anggota tim KKN-PPM UGM Periode II 2027 yang mendokumentasikan cerita, budaya, dan kehidupan masyarakat Kabupaten Bintan."
            />
            <Link href="/people" className="hidden sm:flex items-center gap-2 text-ocean-700 font-sans text-sm font-medium hover:gap-3 transition-all duration-200 flex-shrink-0 ml-8">
              Semua profil <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featuredPeople.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── LOCAL FLAVOURS ────────────────────────────────────────────────── */}
      <section className="section bg-sand-50 relative overflow-hidden" aria-labelledby="food-heading">
        <Image src="/images/element/Group 607.png" alt="" width={260} height={223}
          className="absolute -right-10 -top-4 w-40 md:w-64 h-auto pointer-events-none" />
        <div className="container-editorial relative">
          <div className="flex items-end justify-between mb-10">
            <SectionHeading
              eyebrow="Rasa Bintan"
              title="Kuliner yang bercerita tentang laut dan tanah"
            />
            <Link href="/food" className="hidden sm:flex items-center gap-2 text-ocean-700 font-sans text-sm font-medium hover:gap-3 transition-all duration-200 flex-shrink-0 ml-8">
              Jelajahi kuliner <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredFoods.map((food) => (
              <Link
                key={food.id}
                href={`/food/${food.slug}`}
                className="group card-base card-hover block"
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <Image
                    src={food.photo.src.startsWith('[') ? 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80' : food.photo.src}
                    alt={food.photo.alt}
                    fill className="object-cover img-zoom"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <span className="eyebrow text-[10px] mb-2 block">{food.category}</span>
                  <h3 className="heading-card text-charcoal mb-2 group-hover:text-ocean-700 transition-colors">
                    {food.name}
                  </h3>
                  <p className="text-sm text-charcoal-muted/80 font-sans line-clamp-2">
                    {food.shortDescription}
                  </p>
                  {food.whereToFind && !food.whereToFind.startsWith('[') && (
                    <p className="text-xs text-charcoal-muted/50 font-sans mt-2 flex items-center gap-1">
                      <MapPin size={10} /> {food.whereToFind}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── KKN JOURNAL ───────────────────────────────────────────────────── */}
      <section className="section bg-cream" aria-labelledby="journal-heading">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="eyebrow mb-4">Jurnal KKN</p>
              <h2 id="journal-heading" className="heading-section text-charcoal mb-6">
                Catatan perjalanan dari lapangan
              </h2>
              <p className="text-body mb-6">
                Website ini lahir dari sebuah program KKN (Kuliah Kerja Nyata) mahasiswa. Jurnal KKN mendokumentasikan pengalaman tim di lapangan — dari hari pertama menginjakkan kaki di Bintan hingga hari terakhir yang penuh refleksi.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { day: 'Hari 01', text: 'Kami tiba di Bintan' },
                  { day: 'Hari 07', text: 'Pertama kali mengenal masyarakat pesisir' },
                  { day: 'Hari 15', text: 'Menemukan cerita dari UMKM lokal' },
                  { day: 'Hari 30', text: 'Apa yang kami pelajari' },
                ].map((item) => (
                  <div key={item.day} className="flex items-start gap-4">
                    <span className="flex-shrink-0 font-sans text-xs font-bold text-ocean-600 bg-ocean-50 px-2 py-1 rounded">
                      {item.day}
                    </span>
                    <span className="font-sans text-sm text-charcoal-muted/80">{item.text}</span>
                  </div>
                ))}
              </div>
              <Link href="/jurnal-kkn" className="btn-primary">
                Baca Jurnal <ArrowRight size={15} />
              </Link>
            </div>

            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/5' }}>
              <Image
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                alt="Tim mahasiswa KKN sedang berdiskusi dengan masyarakat lokal"
                fill className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 backdrop-blur-sm">
                <p className="font-serif italic text-charcoal text-sm leading-relaxed">
                  "Kami datang bukan hanya untuk belajar — tapi untuk mendengarkan."
                </p>
                <p className="font-sans text-xs text-charcoal-muted/60 mt-2">— Tim KKN Bintan Berdikari</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── RESPONSIBLE TRAVEL ─────────────────────────────────────────────── */}
      <section className="section bg-mangrove-900 text-white" aria-labelledby="responsible-heading">
        <div className="container-editorial">
          <div className="text-center mb-12">
            <p className="font-sans text-xs font-semibold tracking-[0.25em] uppercase text-mangrove-300 mb-4">
              Wisata Bertanggung Jawab
            </p>
            <h2 id="responsible-heading" className="font-serif font-bold text-white mb-4"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
              Jaga Bintan, untuk semua
            </h2>
            <p className="font-sans text-white/70 max-w-xl mx-auto leading-relaxed text-base">
              Bintan adalah rumah. Ketika kamu berkunjung, kamu adalah tamu. Berikut panduan sederhana untuk berkunjung dengan penuh hormat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {responsibleTravelTips.map((tip, idx) => (
              <div key={tip.title} className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                <span className="font-sans text-xs font-semibold tracking-widest text-sand-300 block mb-4">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif font-semibold text-white text-base mb-2">{tip.title}</h3>
                <p className="font-sans text-white/60 text-sm leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED DESTINATIONS ─────────────────────────────────────────── */}
      <section className="section bg-cream" aria-labelledby="dest-heading">
        <div className="container-editorial">
          <div className="flex items-end justify-between mb-10">
            <SectionHeading
              eyebrow="Destinasi"
              title="Tempat-tempat yang menunggu untuk dijelajahi"
            />
            <Link href="/explore" className="hidden sm:flex items-center gap-2 text-ocean-700 font-sans text-sm font-medium hover:gap-3 transition-all duration-200 flex-shrink-0 ml-8">
              Semua destinasi <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredDests.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CLOSING CTA ───────────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden" aria-label="Ajakan untuk menjelajahi">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2000&q=80"
            alt="Langit dan laut Bintan menjelang senja"
            fill className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 to-charcoal/80" />
        </div>
        <div className="relative z-10 container-editorial text-center">
          <p className="font-sans text-xs font-semibold tracking-[0.25em] uppercase text-white/60 mb-5">
            Bintan Berdikari
          </p>
          <h2 className="font-serif font-bold text-white mb-6 text-balance"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Bintan bukan hanya destinasi untuk dikunjungi,<br className="hidden md:block" /> tapi tempat untuk dipahami.
          </h2>
          <p className="font-sans text-white/75 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Mulailah perjalananmu mengenal Bintan melalui cerita-cerita yang mengalir dari pesisir ke pedalaman.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/explore" className="btn-primary px-8 py-4 text-base">
              Mulai Menjelajahi <ArrowRight size={17} />
            </Link>
            <Link href="/stories" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/50 text-white font-sans font-semibold text-base hover:border-white hover:bg-white/10 transition-all duration-200">
              Baca Cerita
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
