import { PersonCard } from '@/components/PersonCard'
import { people } from '@/data/people'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Manusia Bintan',
  description: 'Mengenal 25 anggota tim KKN-PPM UGM Periode II 2027 — Bintan Berdikari.',
}

export default function PeoplePage() {
  return (
    <div>
      <section className="bg-white border-b border-stone-100 py-16 md:py-20">
        <div className="container-editorial">
          <p className="eyebrow mb-4">Manusia Bintan</p>
          <h1 className="font-serif font-bold text-charcoal mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Tim Bintan Berdikari
          </h1>
          <p className="font-sans text-charcoal-muted text-base max-w-2xl leading-relaxed">
            Mengenal {people.length} anggota tim KKN-PPM UGM Periode II 2027 yang berkolaborasi mendokumentasikan cerita, budaya, dan kehidupan masyarakat Kabupaten Bintan.
          </p>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-editorial">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {people.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
