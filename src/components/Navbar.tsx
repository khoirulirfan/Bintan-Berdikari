'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import './navbar.css'
import { isAktif } from '@/config/features'

const navLinks = [
  { label: 'Serambi Bintan', href: '/' },
  { label: 'Jelajahi', href: '/explore' },
  { label: 'Cerita', href: '/stories' },
  { label: 'Awak Bintari', href: '/people' },
  { label: 'Anyaman Karya', href: '/program' },
  { label: 'Jejak Kenangan', href: '/galeri' },
  { label: 'Kuliner', href: '/food' },
  { label: 'Peta Negeri', href: '/map' },
  { label: 'Itinerari', href: '/itinerary' },
  { label: 'Jurnal KKN', href: '/jurnal-kkn' },
].filter((l) => isAktif(l.href))

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  const isTransparent = isHome && !isScrolled && !mobileOpen

  const item = (link: { label: string; href: string }, size: string) => (
    <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}
      className={cn('nav-item px-2 py-3 font-medium text-cream', size)}>
      {link.label}
    </Link>
  )

  return (
    <>
      <header
        className={cn(
          'site-header fixed top-0 left-0 right-0 z-40 h-[72px] transition-all duration-300',
          isTransparent ? 'bg-transparent' : 'bg-ocean-900 shadow-lg'
        )}
      >
        <div className="container-editorial h-full flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="Bintan Berdikari, beranda">
            <img src="/logo-bintan-berdikari.png" alt="Bintan Berdikari" width={169} height={60} className="h-[60px] w-auto" />
          </Link>
          <nav className="hidden xl:flex items-center whitespace-nowrap" aria-label="Navigasi utama">
            {navLinks.map((l) => item(l, 'text-[13px]'))}
          </nav>
          <Link href="/about" className="hidden xl:inline-flex whitespace-nowrap rounded-lg bg-sand-400 px-4 py-2 text-sm font-semibold text-ocean-950 hover:bg-sand-300">
            Balai Cerita
          </Link>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="xl:hidden p-3 rounded-lg text-cream"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={mobileOpen} aria-controls="mobile-menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={cn('fixed inset-0 z-30 xl:hidden transition-all duration-300', mobileOpen ? 'visible opacity-100' : 'invisible opacity-0')}>
        <div className="absolute inset-0 bg-ocean-950/50" onClick={() => setMobileOpen(false)} />
        <nav className="absolute top-[72px] left-0 right-0 max-h-[calc(100svh-72px)] overflow-y-auto bg-ocean-900 p-4 flex flex-col" aria-label="Navigasi mobile">
          {[...navLinks, { label: 'Balai Cerita', href: '/about' }].map((l) => item(l, 'text-base'))}
        </nav>
      </div>
    </>
  )
}
