import Link from 'next/link'
import { Instagram, Mail } from 'lucide-react'
import { isAktif } from '@/config/features'

const EMAIL = 'kknugm.bintanberdikari@gmail.com'

const footerLinks = {
  Jelajahi: [
    { label: 'Destinasi', href: '/explore' },
    { label: 'Peta Negeri', href: '/map' },
    { label: 'Itinerari', href: '/itinerary' },
    { label: 'Kuliner Lokal', href: '/food' },
  ],
  Cerita: [
    { label: 'Semua Cerita', href: '/stories' },
    { label: 'Awak Bintari', href: '/people' },
    { label: 'Jurnal KKN', href: '/jurnal-kkn' },
    { label: 'Anyaman Karya', href: '/program' },
    { label: 'Jejak Kenangan', href: '/galeri' },
  ],
  'Balai Cerita': [
    { label: 'Tentang Proyek', href: '/about' },
    { label: 'Awak Bintari', href: '/about#team' },
    { label: 'Disclaimer', href: '/about#disclaimer' },
  ],
}

function TikTok() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M14 3h3c.3 2.3 1.8 3.8 4 4v3c-1.5 0-2.9-.4-4-1.200V15a6 6 0 1 1-6-6h1v3.100h-1a2.900 2.900 0 1 0 3 2.900V3z" />
    </svg>
  )
}

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/bintanberdikari', icon: <Instagram size={20} /> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@bintanberdikari', icon: <TikTok /> },
]

// Satu gelombang berulang tiap 720 satuan, sehingga geserannya tersambung tanpa jeda
const WAVE = 'M0 40C180 0 540 80 720 40S1260 0 1440 40V100H0Z'
const layers = [
  { color: '#2CA6A0', y: -14, speed: '18s' },
  { color: '#1D7F99', y: -2, speed: '13s' },
  { color: '#243A4A', y: 12, speed: '24s' },
]

export function Footer() {
  return (
    <footer className="text-white">
      <div className="relative h-24 overflow-hidden bg-cream" aria-hidden="true">
        {layers.map((l) => (
          <svg key={l.color} viewBox="0 0 1440 100" preserveAspectRatio="none"
            className="wave absolute left-0 bottom-0 h-full w-[200%]" style={{ animationDuration: l.speed }}>
            <path d={WAVE} fill={l.color} transform={`translate(0 ${l.y})`} />
          </svg>
        ))}
      </div>

      <div className="bg-[#243A4A] -mt-px">
        <div className="container-editorial py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block mb-5" aria-label="Bintan Berdikari, beranda">
              <img src="/logo-bintan-berdikari.png" alt="Bintan Berdikari" className="h-20 w-auto" />
            </Link>
            <p className="font-sans text-sm text-white/75 max-w-xs mb-6">
              Cerita, manusia, dan tempat dari Kabupaten Bintan, bagian dari program KKN-PPM UGM.
            </p>
            <h3 className="text-xl text-sand-300 mb-3">Sapa Kami</h3>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-sm break-all hover:text-sand-300 mb-4">
              <Mail size={18} className="shrink-0" />
              {EMAIL}
            </a>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={`${s.label} @bintanberdikari`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-sand-400 text-ocean-950 text-sm font-semibold hover:bg-sand-200 transition-colors">
                  {s.icon}
                  @bintanberdikari
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <h3 className="text-xl text-sand-300 mb-4">{group}</h3>
                <ul className="space-y-2.5">
                  {links.filter((l) => isAktif(l.href)).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-white/75 hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/15">
          <div className="container-editorial py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/60">
            <span>© 2027 Bintan Berdikari, KKN-PPM UGM Periode II 2027</span>
            <span>Konten ini bukan representasi resmi Pemerintah Kabupaten Bintan.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
