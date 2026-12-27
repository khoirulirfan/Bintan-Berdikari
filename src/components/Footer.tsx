import Link from 'next/link'
import { Instagram, Mail, MapPin } from 'lucide-react'
import { isAktif } from '@/config/features'

const EMAIL = 'kknugm.bintanberdikari@gmail.com'

const footerLinks = {
  Jelajahi: [{ label: 'Peta Negeri', href: '/map' }],
  Cerita: [
    { label: 'Awak Bintari', href: '/people' },
    { label: 'Anyaman Karya', href: '/program' },
    { label: 'Jejak Kenangan', href: '/galeri' },
  ],
  'Balai Cerita': [
    { label: 'Tentang Proyek', href: '/about' },
    { label: 'Di Balik Layar', href: '/about#team' },
    { label: 'Disclaimer', href: '/about#disclaimer' },
  ],
}

function TikTok() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M14 3h3c.3 2.3 1.8 3.8 4 4v3c-1.5 0-2.9-.4-4-1.200V15a6 6 0 1 1-6-6h1v3.100h-1a2.900 2.900 0 1 0 3 2.900V3z" />
    </svg>
  )
}

const contacts = [
  { label: EMAIL, href: `mailto:${EMAIL}`, icon: <Mail size={18} /> },
  { label: '@bintanberdikari', name: 'Instagram', href: 'https://www.instagram.com/bintanberdikari', icon: <Instagram size={18} /> },
  { label: '@bintanberdikari', name: 'TikTok', href: 'https://www.tiktok.com/@bintanberdikari', icon: <TikTok /> },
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
        {/* Atas: logo, deskripsi, lokasi */}
        <div className="container-editorial pt-14 pb-10 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Link href="/" className="inline-block" aria-label="Bintan Berdikari, beranda">
              <img src="/logo-bintan-berdikari.png" alt="Bintan Berdikari" className="h-20 w-auto" />
            </Link>
          </div>
          <div className="text-sm text-white/80 max-w-xl">
            <p className="text-white/85">
              Merangkai cerita, mengenal manusia, dan menelusuri kehidupan di Kabupaten Bintan. Sebuah perjalanan
              pengabdian, pembelajaran, dan kolaborasi bersama masyarakat melalui KKN-PPM Universitas Gadjah Mada.
            </p>
            <div className="mt-4 flex gap-2">
              <MapPin size={18} className="shrink-0 text-sand-300" />
              <p className="text-white/85">
                <span className="block font-semibold text-white">KKN-PPM UGM Periode II 2027</span>
                Desa Malang Rapat &amp; Desa Teluk Bakau, Kabupaten Bintan, Kepulauan Riau.
              </p>
            </div>
          </div>
        </div>

        {/* Tengah: lima kolom di desktop (Sapa Kami mengisi dua) */}
        <div className="container-editorial border-t border-white/15 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-xl text-sand-300 mb-3">Sapa Kami</h3>
            <p className="text-sm text-white/75 mb-4 max-w-xs">
              Mari terhubung dan menjadi bagian dari cerita Bintan Berdikari.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              {contacts.map((c) => (
                <li key={c.href} className={c.name ? '' : 'w-full'}>
                  <a href={c.href} aria-label={c.name ? `${c.name} ${c.label}` : undefined}
                    {...(c.name && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="flex items-center gap-3 text-sm break-all hover:text-sand-300">
                    <span className="grid place-items-center h-9 w-9 shrink-0 rounded-full bg-sand-400 text-ocean-950">
                      {c.icon}
                    </span>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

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

        {/* Bawah: penutup, hak cipta, disclaimer */}
        <div className="container-editorial border-t border-white/15 py-8 text-center">
          <p className="font-serif text-2xl text-sand-300">Bintan Berdikari</p>
          <p className="mt-1 text-sm text-white/85">Sampai jumpa di cerita dan perjalanan berikutnya.</p>
          <p className="mt-5 text-xs text-white/60">© 2027 Bintan Berdikari — KKN-PPM UGM Periode II 2027.</p>
          <p className="mt-1 text-xs text-white/60">
            Website ini dikelola oleh tim KKN-PPM UGM Periode II 2027 Bintan Berdikari dan bukan merupakan kanal
            resmi Pemerintah Kabupaten Bintan.
          </p>
        </div>
      </div>
    </footer>
  )
}
