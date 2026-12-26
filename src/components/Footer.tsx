import Link from 'next/link'
import { Compass, Instagram, Youtube, Heart } from 'lucide-react'

const footerLinks = {
  Jelajahi: [
    { label: 'Destinasi', href: '/explore' },
    { label: 'Peta Interaktif', href: '/map' },
    { label: 'Itinerari', href: '/itinerary' },
  ],
  Cerita: [
    { label: 'Semua Cerita', href: '/stories' },
    { label: 'Manusia Bintan', href: '/people' },
    { label: 'Jurnal KKN', href: '/jurnal-kkn' },
  ],
  'Rasa Bintan': [
    { label: 'Kuliner Lokal', href: '/food' },
    { label: 'Jajanan Tradisional', href: '/food?category=jajanan' },
    { label: 'Seafood', href: '/food?category=seafood' },
  ],
  Tentang: [
    { label: 'Tentang Proyek', href: '/about' },
    { label: 'Tim KKN', href: '/about#team' },
    { label: 'Disclaimer', href: '/about#disclaimer' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      {/* Main footer */}
      <div className="container-editorial py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-full bg-ocean-700 flex items-center justify-center">
                <Compass size={17} className="text-white" />
              </div>
              <div>
                <span className="font-serif font-semibold text-xl text-white block leading-none">
                  Bintan Berdikarii
                </span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-white/50">
                  Stories · People · Places
                </span>
              </div>
            </Link>
            <p className="font-sans text-sm text-white/60 leading-relaxed max-w-xs mb-6">
              Platform storytelling dan penemuan lokal Kabupaten Bintan, Kepulauan Riau. 
              Didirikan sebagai bagian dari program KKN mahasiswa.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram Senandung Bintan"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center 
                           hover:bg-ocean-600 transition-colors duration-200"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                aria-label="YouTube Senandung Bintan"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center 
                           hover:bg-ocean-600 transition-colors duration-200"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-white/65 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-editorial py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-white/40">
            © 2024 Senandung Bintan. Inisiatif KKN mahasiswa.
          </p>
          <p className="font-sans text-xs text-white/40 flex items-center gap-1.5">
            Dibuat dengan <Heart size={11} className="text-ocean-400" /> untuk Bintan
          </p>
          <p className="font-sans text-xs text-white/40">
            Konten ini bukan representasi resmi Pemerintah Kabupaten Bintan.
          </p>
        </div>
      </div>
    </footer>
  )
}
