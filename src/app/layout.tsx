import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://bintanberdikari.id'),
  title: {
    default: 'Bintan Berdikari — KKN PPM UGM 2027',
    template: '%s | Bintan Berdikari',
  },
  description:
    'Jelajahi Bintan melalui cerita, manusia, dan tempatnya. Platform digital storytelling dan penemuan lokal Kabupaten Bintan, Kepulauan Riau.',
  keywords: [
    'Bintan',
    'Kepulauan Riau',
    'wisata Bintan',
    'budaya Melayu',
    'kuliner Bintan',
    'Pantai Trikora',
    'Pulau Penyengat',
    'KKN',
    'destinasi lokal',
    'ekowisata Bintan',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://bintanberdikari.id',
    siteName: 'Bintan Berdikari',
    title: 'Bintan Berdikari — KKN PPM UGM 2027',
    description:
      'Jelajahi Bintan melalui cerita, manusia, dan tempatnya. Platform digital storytelling dan penemuan lokal Kabupaten Bintan, Kepulauan Riau.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bintan Berdikari — Stories, People, Places',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bintan Berdikari — KKN PPM UGM 2027',
    description: 'Jelajahi Bintan melalui cerita, manusia, dan tempatnya. Platform digital storytelling dan penemuan lokal Kabupaten Bintan, Kepulauan Riau.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: 'Tim KKN PPM UGM 2027 - Bintan Berdikari' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Jost:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-cream">
        <Navbar />
        <main className="flex-1 pt-[72px]">
          {children}
        </main>
        <div className="bg-cream" aria-hidden="true">
          <img src="/images/element/Vector%2018.png" alt="" className="block w-full h-24 object-fill" />
        </div>
        <Footer />
      </body>
    </html>
  )
}
