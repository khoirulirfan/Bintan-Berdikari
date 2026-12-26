import type { Itinerary } from '@/types'

export const itineraries: Itinerary[] = [
  {
    id: 'itin-001',
    slug: '1-hari-mengenal-bintan',
    title: '1 Hari Mengenal Bintan',
    subtitle: 'Sebuah pengantar singkat ke jiwa pulau ini',
    duration: '1 Hari',
    theme: 'Pengenalan & Eksplorasi Ringan',
    description: 'Itinerari satu hari yang dirancang sebagai pengantar — menyentuh beberapa wajah Bintan tanpa tergesa, dari pesisir hingga pusat kota bersejarah.',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200&q=85',
      alt: 'Pantai Trikora, salah satu titik dalam itinerari 1 hari Bintan',
      isPending: false,
    },
    days: [
      {
        day: 1,
        title: 'Dari Pesisir ke Kota Bersejarah',
        stops: [
          {
            time: 'Pagi',
            place: 'Pantai Trikora',
            description: 'Mulai hari dengan udara segar di Pantai Trikora. Sarapan di warung lokal, menikmati pemandangan nelayan yang baru pulang melaut.',
            category: 'alam',
          },
          {
            time: 'Siang',
            place: 'Tanjungpinang Kota',
            description: 'Jelajahi pusat kota Tanjungpinang — kunjungi pasar tradisional, menikmati kuliner lokal termasuk gonggong.',
            category: 'budaya',
          },
          {
            time: 'Sore',
            place: 'Pulau Penyengat',
            description: 'Menyeberang dengan pompong ke Pulau Penyengat. Kunjungi Masjid Raya Sultan Riau dan situs bersejarah peninggalan Kerajaan Riau-Lingga.',
            category: 'sejarah',
          },
          {
            time: 'Malam',
            place: 'Waterfront Tanjungpinang',
            description: 'Menikmati sore dan malam di waterfront Tanjungpinang dengan pemandangan laut dan kuliner malam hari.',
            category: 'kuliner',
          },
        ],
        notes: 'Itinerari ini bersifat fleksibel. Sesuaikan dengan minat dan kondisi cuaca.',
      },
    ],
    highlights: ['Pantai Trikora', 'Gonggong lokal', 'Pulau Penyengat'],
    disclaimer: 'Ini adalah itinerari editorial, bukan paket wisata komersial. Tidak ada afiliasi dengan operator wisata manapun. Waktu tempuh dan kondisi aktual dapat berbeda — selalu verifikasi sebelum berkunjung.',
    status: 'published',
  },
  {
    id: 'itin-002',
    slug: 'jejak-budaya-melayu',
    title: 'Jejak Budaya Melayu',
    subtitle: 'Menyelami warisan dan tradisi yang membentuk Bintan',
    duration: '2 Hari',
    theme: 'Sejarah & Budaya',
    description: 'Perjalanan dua hari yang fokus pada dimensi sejarah dan budaya Kepulauan Riau — dari Pulau Penyengat sebagai pusat peradaban Melayu hingga tradisi-tradisi yang masih hidup.',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1600298882525-1a04d88fe4cf?w=1200&q=85',
      alt: 'Warisan arsitektur bersejarah Kepulauan Riau',
      isPending: false,
    },
    days: [
      {
        day: 1,
        title: 'Pulau Penyengat — Jantung Peradaban Melayu',
        stops: [
          {
            place: 'Pulau Penyengat',
            description: 'Seharian menjelajahi Pulau Penyengat: Masjid Raya Sultan Riau, benteng, makam raja-raja, dan percakapan dengan warga lokal.',
            category: 'sejarah',
          },
        ],
      },
      {
        day: 2,
        title: 'Budaya yang Hidup di Darat',
        stops: [
          {
            place: '[Lokasi budaya Bintan — akan dikonfirmasi selama KKN]',
            description: '[Detail akan dikumpulkan melalui penelitian lapangan]',
            category: 'budaya',
          },
        ],
        notes: '[Rencana hari kedua akan dilengkapi berdasarkan temuan lapangan KKN]',
      },
    ],
    disclaimer: 'Ini adalah itinerari editorial, bukan paket wisata komersial. Konten akan diperbarui berdasarkan temuan lapangan.',
    status: 'draft',
  },
  {
    id: 'itin-003',
    slug: 'rasa-bintan',
    title: 'Rasa Bintan',
    subtitle: 'Menjelajahi Bintan melalui makanan dan minuman lokalnya',
    duration: '1 Hari',
    theme: 'Kuliner',
    description: 'Itinerari yang berpusat pada pengalaman kuliner — dari pasar pagi hingga warung malam, mencicipi berbagai rasa yang mendefinisikan identitas Bintan.',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=85',
      alt: 'Gonggong dan kuliner pesisir Bintan',
      isPending: false,
    },
    days: [
      {
        day: 1,
        title: 'Perjalanan Rasa Seharian',
        stops: [
          {
            time: 'Pagi',
            place: 'Pasar Tradisional',
            description: 'Mulai dari pasar pagi — melihat langsung hasil laut segar, rempah-rempah, dan kehidupan perdagangan lokal. [Lokasi pasar spesifik akan dikonfirmasi]',
            category: 'kuliner',
          },
          {
            time: 'Siang',
            place: 'Warung Gonggong',
            description: 'Pengalaman makan gonggong di warung lokal — bukan di restoran mewah, tapi di tempat di mana masyarakat setempat benar-benar makan.',
            category: 'kuliner',
          },
          {
            time: 'Sore',
            place: '[Warung Kuliner Lokal — akan dikonfirmasi]',
            description: '[Lokasi dan detail akan dikumpulkan selama KKN]',
            category: 'kuliner',
          },
        ],
      },
    ],
    disclaimer: 'Ini adalah itinerari editorial. Informasi warung dan harga akan diverifikasi dan diperbarui berdasarkan dokumentasi lapangan.',
    status: 'draft',
  },
]
