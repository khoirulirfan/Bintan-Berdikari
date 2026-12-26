import type { Person } from '@/types'

const teamMembers = [
  'Naila',
  'Albani',
  'Helmi',
  'Fatih',
  'Ahmad',
  'Putra',
  'Gusti',
  'Davina',
  'Aliyya',
  'Nita',
  'Yazid',
  'Aca',
  'Nayla',
  'Nisa',
  'Irfan',
  'Sakila',
  'Aini',
  'Allysiah',
  'Salwa',
  'Lala',
  'Kiya',
  'Anjel',
  'Fahrita',
  'Reza',
  'Ayin',
]

export const people: Person[] = teamMembers.map((name, index) => {
  const slug = name.toLowerCase()
  return {
    id: `person-${String(index + 1).padStart(3, '0')}`,
    slug,
    name,
    occupation: 'Anggota Tim KKN',
    village: 'KKN-PPM UGM Periode II 2027',
    district: 'Kabupaten Bintan',
    shortBio: 'Anggota tim KKN-PPM UGM Periode II 2027 — Bintan Berdikari.',
    photo: {
      src: `/images/team/${slug}.jpg`,
      alt: `${name} — Tim KKN Bintan Berdikari`,
      isPending: false,
    },
    status: 'published',
  }
})
