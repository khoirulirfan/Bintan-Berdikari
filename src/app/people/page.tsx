import { SectionHeading } from '@/components/SectionHeading'
import { PersonCard } from '@/components/PersonCard'
import { people } from '@/data/people'
import type { Metadata } from 'next'
import { AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Manusia Bintan',
  description: 'Mengenal orang-orang di balik Pulau Bintan — nelayan, pengrajin, pedagang, dan penggerak komunitas.',
}

export default function PeoplePage() {
  return (
    <div>
      <section className="bg-white border-b border-stone-100 py-16 md:py-20">
        <div className="container-editorial">
          <p className="eyebrow mb-4">Manusia Bintan</p>
          <h1 className="font-serif font-bold text-charcoal mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Meet the People of Bintan
          </h1>
          <p className="font-sans text-charcoal-muted text-base max-w-2xl leading-relaxed">
            Di balik setiap pantai dan setiap tradisi, ada manusia yang menghidupkannya. Temukan cerita-cerita mereka di sini.
          </p>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-editorial">
          {/* Data collection notice */}
          <div className="flex items-start gap-3 p-5 rounded-xl bg-sand-50 border border-sand-200 mb-10">
            <AlertTriangle size={18} className="text-sand-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-sm text-sand-800 font-semibold mb-1">Profil dalam pengembangan</p>
              <p className="font-sans text-sm text-sand-700">
                Profil orang-orang nyata Bintan sedang dikumpulkan melalui wawancara lapangan selama program KKN. 
                Semua identitas yang ditampilkan saat ini adalah placeholder. Tidak ada nama atau informasi yang diinventarisasi.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {people.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
