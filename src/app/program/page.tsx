import type { Metadata } from 'next'
import { programs } from '@/data/programs'

export const metadata: Metadata = { title: 'Anyaman Karya — Bintan Berdikari' }

export default function ProgramPage() {
  return (
    <section className="section">
      <div className="container-editorial">
        <h1 className="heading-section plate mb-10">Anyaman Karya</h1>
        {programs.length === 0 ? (
          <p>Program kerja akan segera hadir.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <article key={p.title} className="bg-sand-100 p-3 shadow-sm">
                {p.image && <img src={p.image} alt={p.title} className="w-full aspect-[4/3] object-cover" />}
                <div className="p-3">
                  <p className="text-sm font-semibold text-ocean-700">{p.cluster}</p>
                  <h2 className="text-2xl mb-2">{p.title}</h2>
                  <p className="text-sm">{p.description}</p>
                  {p.pic && <p className="text-sm mt-3">Penanggung jawab: {p.pic}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
