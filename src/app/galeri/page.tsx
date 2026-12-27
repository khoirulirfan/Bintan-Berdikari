import type { Metadata } from 'next'
import { gallery } from '@/data/gallery'

export const metadata: Metadata = { title: 'Jejak Kenangan — Bintan Berdikari' }

export default function GaleriPage() {
  return (
    <section className="section">
      <div className="container-editorial">
        <h1 className="heading-section plate mb-10">Jejak Kenangan</h1>
        {gallery.length === 0 ? (
          <p>Foto kegiatan akan segera hadir.</p>
        ) : (
          <div className="columns-2 lg:columns-3 gap-4">
            {gallery.map((f) => (
              <figure key={f.src} className="mb-4 break-inside-avoid bg-sand-100 p-2 shadow-sm">
                <img src={f.src} alt={f.caption} loading="lazy" className="w-full" />
                <figcaption className="pt-2 text-sm text-center">{f.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
