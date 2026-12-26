'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Compass } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Jelajahi', href: '/explore' },
  { label: 'Cerita', href: '/stories' },
  { label: 'Manusia', href: '/people' },
  { label: 'Kuliner', href: '/food' },
  { label: 'Peta', href: '/map' },
  { label: 'Itinerari', href: '/itinerary' },
  { label: 'Jurnal KKN', href: '/jurnal-kkn' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isTransparent = isHome && !isScrolled && !mobileOpen

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          isTransparent
            ? 'bg-transparent'
            : 'bg-cream/95 backdrop-blur-md shadow-sm border-b border-stone-200/60'
        )}
        style={{ height: '72px' }}
      >
        <div className="container-editorial h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="Bintan Berdikarii — Beranda"
          >
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300',
              isTransparent ? 'bg-white/20' : 'bg-ocean-800'
            )}>
              <Compass
                size={16}
                className={cn('transition-colors duration-300', isTransparent ? 'text-white' : 'text-white')}
              />
            </div>
            <div className="leading-tight">
              <span className={cn(
                'font-serif font-semibold text-lg block leading-none transition-colors duration-300',
                isTransparent ? 'text-white' : 'text-charcoal'
              )}>
                Bintan Berdikarii
              </span>
              <span className={cn(
                'font-sans text-[10px] tracking-widest uppercase block transition-colors duration-300',
                isTransparent ? 'text-white/70' : 'text-charcoal-muted/60'
              )}>
                Stories · People · Places
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3.5 py-2 rounded-full font-sans text-sm font-medium transition-all duration-200',
                  pathname === link.href
                    ? isTransparent
                      ? 'bg-white/20 text-white'
                      : 'bg-ocean-50 text-ocean-700'
                    : isTransparent
                    ? 'text-white/85 hover:bg-white/15 hover:text-white'
                    : 'text-charcoal-muted hover:bg-stone-100 hover:text-charcoal'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/about"
              className={cn(
                'text-sm font-sans font-medium px-4 py-2 rounded-full transition-all duration-200',
                isTransparent
                  ? 'border border-white/40 text-white hover:bg-white/15'
                  : 'border border-ocean-800 text-ocean-800 hover:bg-ocean-800 hover:text-white'
              )}
            >
              Tentang
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              'lg:hidden p-2 rounded-full transition-all duration-200',
              isTransparent ? 'text-white hover:bg-white/15' : 'text-charcoal hover:bg-stone-100'
            )}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-30 lg:hidden transition-all duration-300',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        {/* Drawer */}
        <div
          className={cn(
            'absolute top-[72px] left-0 right-0 bg-cream shadow-2xl transition-transform duration-300',
            mobileOpen ? 'translate-y-0' : '-translate-y-8'
          )}
        >
          <nav className="px-4 py-6 flex flex-col gap-1" aria-label="Navigasi mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-3 rounded-xl font-sans text-base font-medium transition-all duration-200',
                  pathname === link.href
                    ? 'bg-ocean-50 text-ocean-700'
                    : 'text-charcoal-muted hover:bg-stone-100 hover:text-charcoal'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/about"
              className="px-4 py-3 rounded-xl font-sans text-base font-medium text-charcoal-muted hover:bg-stone-100 hover:text-charcoal transition-all duration-200"
            >
              Tentang
            </Link>
          </nav>
        </div>
      </div>
    </>
  )
}
