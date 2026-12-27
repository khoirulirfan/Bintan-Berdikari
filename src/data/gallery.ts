// Simpan foto di public/images/galeri, lalu daftarkan di sini.
export interface Photo {
  src: string // contoh: '/images/galeri/foto-1.jpg'
  caption: string
}

export const gallery: Photo[] = [
  // { src: '/images/galeri/foto-1.jpg', caption: 'Keterangan foto' },
]
