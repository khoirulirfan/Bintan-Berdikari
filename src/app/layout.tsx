import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const title = 'Bintan Berdikari | KKN-PPM UGM Periode II 2027'
const description =
  'Bintan Berdikari merupakan program KKN-PPM UGM Periode II 2027 di Desa Malang Rapat dan Desa Teluk Bakau, Kabupaten Bintan. Berkolaborasi menghadirkan inovasi teknologi, pemberdayaan masyarakat, digitalisasi UMKM, dan pengembangan potensi lokal.'

export const metadata: Metadata = {
  metadataBase: new URL('https://bintan-berdikari.vercel.app'),
  title: {
    default: title,
    template: '%s | Bintan Berdikari',
  },
  description,
  keywords: [
    'KKN UGM 2027',
    'KKN-PPM UGM Bintan',
    'Bintan Berdikari',
    'Desa Malang Rapat',
    'Desa Teluk Bakau',
    'Gunung Kijang',
    'digitalisasi UMKM Bintan',
    'potensi wisata Bintan',
    'pemberdayaan masyarakat',
    'inovasi teknologi desa',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://bintan-berdikari.vercel.app',
    siteName: 'Bintan Berdikari',
    title,
    description,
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
    title,
    description,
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
        <Footer />
      </body>
    </html>
  )
}
