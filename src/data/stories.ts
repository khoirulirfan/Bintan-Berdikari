import type { Story } from '@/types'

export const stories: Story[] = [
  {
    id: 'story-001',
    slug: 'gonggong-dan-identitas-kuliner-bintan',
    title: 'Gonggong dan Identitas Kuliner Bintan',
    titleLocal: 'Gonggong: Dari Laut ke Meja Makan',
    category: 'food',
    excerpt: 'Kerang gonggong bukan sekadar makanan — ia adalah simbol identitas kuliner Kepulauan Riau yang menghubungkan masyarakat pesisir dengan laut.',
    openingQuote: 'Di sini, makan gonggong bukan sekadar makan. Ini cara kami mengenal laut.',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=85',
      alt: 'Gonggong, kerang khas Kepulauan Riau disajikan segar',
      isPending: false,
    },
    author: 'Tim Bintan Berdikari',
    authorRole: 'Redaksi',
    publishedAt: '2024-01-15',
    readingTime: 5,
    content: [
      {
        type: 'paragraph',
        text: 'Gonggong (Strombus canarium) adalah kerang laut yang menjadi ikon kuliner Kepulauan Riau. Bagi masyarakat Bintan dan Tanjungpinang, gonggong bukan sekadar hidangan — ia adalah penanda identitas, simbol kebanggaan, dan penghubung antara kehidupan darat dan laut.',
      },
      {
        type: 'paragraph',
        text: 'Cara makannya pun khas: cukup direbus, lalu dicocol dengan saus kacang atau sambal. Yang membuat gonggong istimewa adalah kesederhanaan ini — tidak perlu bumbu yang rumit, cukup kesegaran laut yang berbicara sendiri.',
      },
      {
        type: 'pullquote',
        text: 'Gonggong adalah cara Bintan bercerita tentang lautnya kepada dunia.',
      },
      {
        type: 'paragraph',
        text: 'Di Tanjungpinang, gonggong mudah ditemukan di warung-warung pesisir dan pasar tradisional. Harganya relatif terjangkau, dan cara makannya menjadi ritual sosial — dimakan bersama, dicocol bersama, dinikmati bersama.',
      },
      {
        type: 'paragraph',
        text: '[Informasi lebih lanjut mengenai lokasi spesifik, harga, dan cerita pedagang gonggong lokal akan dikumpulkan selama program KKN.]',
      },
    ],
    relatedPlaces: ['pantai-trikora'],
    tags: ['kuliner', 'gonggong', 'seafood', 'identitas lokal'],
    status: 'published',
  },
  {
    id: 'story-002',
    slug: 'perahu-jong-warisan-budaya-melayu',
    title: 'Perahu Jong: Warisan Bahari yang Bertahan',
    category: 'culture',
    excerpt: 'Perahu jong adalah perahu layar tradisional Melayu yang menjadi bagian dari warisan budaya bahari Kepulauan Riau. Setiap detail ukirannya adalah cerita.',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=1200&q=85',
      alt: 'Perahu tradisional berlayar di perairan Kepulauan Riau',
      isPending: false,
    },
    author: 'Tim Bintan Berdikari',
    authorRole: 'Redaksi',
    publishedAt: '2024-02-01',
    readingTime: 6,
    content: [
      {
        type: 'paragraph',
        text: 'Di Kepulauan Riau, laut bukan hanya sumber kehidupan — ia adalah jalan, rumah, dan identitas. Perahu jong adalah perwujudan hubungan itu: sebuah perahu layar tradisional Melayu yang dibuat dengan keahlian turun-temurun.',
      },
      {
        type: 'paragraph',
        text: 'Jong dalam budaya Melayu Riau merujuk pada perahu layar yang digunakan dalam perlombaan tradisional. Festival perahu jong biasanya diadakan pada perayaan-perayaan tertentu, menjadi ajang adu keahlian sekaligus pelestarian budaya bahari.',
      },
      {
        type: 'pullquote',
        text: 'Membuat jong bukan sekadar membuat perahu. Ia adalah cara kami berdialog dengan laut.',
      },
      {
        type: 'paragraph',
        text: '[Informasi lebih lanjut tentang pengrajin perahu jong, lokasi festival, dan komunitas pelestari — akan dikumpulkan selama KKN.]',
      },
    ],
    tags: ['budaya', 'perahu jong', 'bahari', 'tradisi Melayu'],
    status: 'published',
  },
  {
    id: 'story-003',
    slug: 'gurindam-dua-belas-warisan-sastra',
    title: 'Gurindam Dua Belas: Ketika Puisi Menjadi Hukum',
    category: 'history',
    excerpt: 'Dari Pulau Penyengat, Raja Ali Haji menuliskan Gurindam Dua Belas — sebuah karya sastra yang sekaligus menjadi panduan moral masyarakat Melayu.',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=85',
      alt: 'Buku dan manuskrip tua, simbol warisan sastra Melayu',
      isPending: false,
    },
    author: 'Tim Bintan Berdikari',
    authorRole: 'Redaksi',
    publishedAt: '2024-02-15',
    readingTime: 7,
    content: [
      {
        type: 'paragraph',
        text: 'Pada tahun 1847, seorang ulama, pujangga, dan pemikir besar bernama Raja Ali Haji menuliskan sebuah karya yang hingga kini menjadi bagian tak terpisahkan dari identitas sastra Melayu: Gurindam Dua Belas.',
      },
      {
        type: 'paragraph',
        text: 'Ditulis di Pulau Penyengat, Tanjungpinang, Gurindam Dua Belas berisi dua belas pasal yang memuat ajaran moral, etika bermasyarakat, dan panduan hidup berdasarkan nilai-nilai Islam dan tradisi Melayu.',
      },
      {
        type: 'pullquote',
        text: 'Barang siapa mengenal diri, maka telah mengenal akan Tuhan yang bahari. — Raja Ali Haji, Gurindam Dua Belas',
      },
      {
        type: 'paragraph',
        text: 'Raja Ali Haji juga dikenal sebagai salah satu tokoh yang meletakkan fondasi tata bahasa Melayu modern melalui karyanya Bustanul Katibin. Warisannya masih hidup hingga hari ini, tidak hanya dalam teks, tetapi dalam cara masyarakat Kepulauan Riau mengenal dan merayakan identitas mereka.',
      },
    ],
    relatedPlaces: ['pulau-penyengat'],
    tags: ['sejarah', 'sastra Melayu', 'Raja Ali Haji', 'Pulau Penyengat'],
    status: 'published',
  },
  {
    id: 'story-004',
    slug: 'kehidupan-nelayan-pesisir-bintan',
    title: 'Sebelum Fajar: Kehidupan Nelayan Pesisir Bintan',
    category: 'people',
    excerpt: '[Cerita tentang kehidupan nelayan pesisir Bintan — akan dikumpulkan melalui dokumentasi lapangan selama KKN]',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=1200&q=85',
      alt: 'Nelayan berangkat melaut sebelum fajar — ilustrasi kehidupan pesisir',
      isPending: false,
    },
    author: 'Tim KKN Bintan Berdikari',
    authorRole: 'KKN Field Team',
    publishedAt: '2024-03-01',
    readingTime: 8,
    content: [
      {
        type: 'paragraph',
        text: '[Cerita ini akan dikumpulkan melalui wawancara mendalam dengan nelayan lokal selama program KKN. Informasi yang akan dicakup meliputi: rutinitas harian, jenis tangkapan, jalur melaut, perubahan iklim yang dirasakan, dan harapan untuk generasi berikutnya.]',
      },
      {
        type: 'paragraph',
        text: '[Nama narasumber, lokasi, dan kutipan langsung akan ditambahkan setelah dokumentasi lapangan selesai.]',
      },
    ],
    tags: ['nelayan', 'pesisir', 'masyarakat lokal', 'kkn-journal'],
    status: 'placeholder',
  },
  {
    id: 'story-005',
    slug: 'kkn-hari-pertama-tiba-di-bintan',
    title: 'Hari Pertama: Kami Tiba di Bintan',
    category: 'kkn-journal',
    excerpt: 'Catatan perjalanan tim KKN Bintan Berdikari di hari pertama — ketika Pulau Bintan menyambut kami dengan angin laut dan rasa ingin tahu yang besar.',
    openingQuote: 'Bintan, kami datang bukan hanya untuk belajar — tapi untuk mendengarkan.',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=85',
      alt: 'Tim KKN tiba di Bintan — momen pertama menyentuh tanah pulau',
      isPending: true,
    },
    author: 'Tim KKN Bintan Berdikari',
    authorRole: 'KKN Field Team',
    publishedAt: '2024-03-10',
    readingTime: 4,
    content: [
      {
        type: 'paragraph',
        text: '[Catatan harian KKN Hari 1 — akan ditulis berdasarkan dokumentasi lapangan dan refleksi tim]',
      },
      {
        type: 'paragraph',
        text: '[Konten jurnal ini adalah template yang akan diisi dengan narasi asli dari pengalaman lapangan tim KKN]',
      },
    ],
    tags: ['kkn', 'jurnal', 'perjalanan', 'Bintan'],
    status: 'placeholder',
  },
]
