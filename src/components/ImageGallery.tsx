'use client'

import Image from 'next/image'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import type { ImageAsset } from '@/types'
import { cn } from '@/lib/utils'

interface ImageGalleryProps {
  images: ImageAsset[]
  className?: string
}

function safeImageSrc(src: string, fallback: string): string {
  return src.startsWith('[') ? fallback : src
}

const FALLBACK = 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200&q=80'

export function ImageGallery({ images, className }: ImageGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  if (!images.length) return null

  const displayImages = images.filter((img) => !img.isPending)

  if (!displayImages.length) return null

  const navigate = (dir: 'prev' | 'next') => {
    if (lightbox === null) return
    if (dir === 'prev') setLightbox((lightbox - 1 + displayImages.length) % displayImages.length)
    else setLightbox((lightbox + 1) % displayImages.length)
  }

  return (
    <>
      <div className={cn('grid gap-3', className, displayImages.length === 1 ? 'grid-cols-1' : displayImages.length === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3')}>
        {displayImages.map((img, i) => (
          <button
            key={i}
            className="group relative overflow-hidden rounded-xl aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500"
            onClick={() => setLightbox(i)}
            aria-label={`Lihat gambar: ${img.alt}`}
          >
            <Image
              src={safeImageSrc(img.src, FALLBACK)}
              alt={img.alt}
              fill
              className="object-cover img-zoom"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300 flex items-center justify-center">
              <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            {img.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xs font-sans">{img.caption}</p>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galeri foto"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Tutup galeri"
          >
            <X size={22} />
          </button>

          <button
            onClick={() => navigate('prev')}
            className="absolute left-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="relative max-w-4xl w-full max-h-[80vh] aspect-[4/3]">
            <Image
              src={safeImageSrc(displayImages[lightbox].src, FALLBACK)}
              alt={displayImages[lightbox].alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>

          <button
            onClick={() => navigate('next')}
            className="absolute right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Foto berikutnya"
          >
            <ChevronRight size={22} />
          </button>

          <div className="absolute bottom-4 text-center">
            {displayImages[lightbox].caption && (
              <p className="text-white/80 text-sm font-sans mb-1">{displayImages[lightbox].caption}</p>
            )}
            <p className="text-white/40 text-xs font-sans">
              {lightbox + 1} / {displayImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
