// Saklar bagian website. Ubah false menjadi true untuk mengaktifkan kembali.
export const aktif = {
  jelajahi: false,
  cerita: false,
  kuliner: false,
  itinerari: false,
  jurnal: false,
  ajakan: false, // foto besar berisi kalimat ajakan di akhir beranda
}

const rute: Record<string, keyof typeof aktif> = {
  '/explore': 'jelajahi',
  '/stories': 'cerita',
  '/food': 'kuliner',
  '/itinerary': 'itinerari',
  '/jurnal-kkn': 'jurnal',
}

// false jika alamat termasuk bagian yang sedang dimatikan
export function isAktif(path: string) {
  const key = rute['/' + path.split(/[/?#]/)[1]]
  return key ? aktif[key] : true
}
