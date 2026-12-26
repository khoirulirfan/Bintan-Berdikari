import type { JournalEntry } from '@/types'

export const journalEntries: JournalEntry[] = [
  {
    id: 'journal-001',
    dayNumber: 1,
    date: '[Tanggal akan diisi]',
    title: 'Kami Tiba di Bintan',
    excerpt: 'Hari pertama menyentuh tanah Bintan. Laut menyambut kami dengan angin hangat dan pertanyaan-pertanyaan yang belum terjawab.',
    content: [
      {
        type: 'paragraph',
        text: '[Catatan hari pertama — akan ditulis berdasarkan dokumentasi lapangan tim KKN]',
      },
      {
        type: 'paragraph',
        text: '[Konten ini adalah template yang menunggu narasi asli dari pengalaman tim di lapangan]',
      },
    ],
    photo: {
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85',
      alt: 'Kedatangan tim di Bintan — [foto dokumentasi lapangan pending]',
      isPending: true,
    },
    location: 'Tanjungpinang / Bintan',
    tags: ['kedatangan', 'hari-pertama', 'orientasi'],
    status: 'placeholder',
  },
  {
    id: 'journal-002',
    dayNumber: 7,
    date: '[Tanggal akan diisi]',
    title: 'Pertama Kali Mengenal Masyarakat Pesisir',
    excerpt: 'Minggu pertama membawa kami ke tepi pantai, bertemu dengan orang-orang yang hidupnya ditenun dari ritme laut.',
    content: [
      {
        type: 'paragraph',
        text: '[Catatan minggu pertama — interaksi awal dengan masyarakat pesisir akan didokumentasikan]',
      },
      {
        type: 'paragraph',
        text: '[Akan mencakup: nama-nama yang diizinkan untuk dipublikasikan, cerita yang rela dibagikan, dan pelajaran awal tentang kehidupan pesisir Bintan]',
      },
    ],
    photo: {
      src: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=800&q=85',
      alt: 'Masyarakat pesisir Bintan — [foto dokumentasi lapangan pending]',
      isPending: true,
    },
    location: '[Lokasi akan dikonfirmasi]',
    tags: ['masyarakat-pesisir', 'nelayan', 'minggu-pertama'],
    status: 'placeholder',
  },
  {
    id: 'journal-003',
    dayNumber: 15,
    date: '[Tanggal akan diisi]',
    title: 'Menemukan Cerita dari UMKM Lokal',
    excerpt: 'Di balik layar ekonomi Bintan yang kasat mata, ada ribuan cerita UMKM — perjuangan kecil yang menggerakkan roda kehidupan lokal.',
    content: [
      {
        type: 'paragraph',
        text: '[Catatan tentang kunjungan dan wawancara dengan pelaku UMKM lokal — akan dikumpulkan selama KKN]',
      },
      {
        type: 'paragraph',
        text: '[Akan mencakup: jenis UMKM yang ditemui, tantangan yang dihadapi, harapan dan potensi yang dimiliki]',
      },
    ],
    location: '[Lokasi akan dikonfirmasi]',
    tags: ['UMKM', 'ekonomi-lokal', 'wirausaha'],
    status: 'placeholder',
  },
  {
    id: 'journal-004',
    dayNumber: 24,
    date: '[Tanggal akan diisi]',
    title: 'Mendokumentasikan Budaya dan Lingkungan',
    excerpt: 'Memasuki fase dokumentasi intensif — merekam cerita, memotret kehidupan, dan mencoba memahami apa yang membuat Bintan menjadi Bintan.',
    content: [
      {
        type: 'paragraph',
        text: '[Catatan fase dokumentasi — akan mencakup proses pengumpulan data, tantangan, dan temuan menarik]',
      },
    ],
    location: '[Lokasi akan dikonfirmasi]',
    tags: ['dokumentasi', 'budaya', 'lingkungan', 'refleksi'],
    status: 'placeholder',
  },
  {
    id: 'journal-005',
    dayNumber: 30,
    date: '[Tanggal akan diisi]',
    title: 'Apa yang Kami Pelajari',
    excerpt: 'Hari terakhir di Bintan. Bukan saatnya menyimpulkan — tapi merefleksikan apa yang dibawa pulang dan apa yang akan terus tumbuh setelah kami pergi.',
    content: [
      {
        type: 'paragraph',
        text: '[Refleksi akhir KKN — pelajaran, kesadaran baru, dan komitmen untuk terus bercerita tentang Bintan]',
      },
    ],
    tags: ['refleksi', 'penutup', 'pelajaran', 'komitmen'],
    status: 'placeholder',
  },
]
