// Isi program kerja di sini. Salin contoh di bawah, hapus tanda //, lalu ubah isinya.
export interface Program {
  title: string
  cluster: 'Agro' | 'Saintek' | 'Soshum' | 'Medika'
  description: string
  pic?: string // penanggung jawab
  image?: string // contoh: '/images/program/nama-file.jpg'
}

export const programs: Program[] = [
  // {
  //   title: 'Nama program',
  //   cluster: 'Saintek',
  //   description: 'Penjelasan singkat program.',
  //   pic: 'Nama anggota',
  //   image: '/images/program/nama-file.jpg',
  // },
]
