import type { Person } from '@/types'

const teamMembers: { name: string; role: string }[] = [
  { name: 'Fatih', role: 'Kormanit' },
  { name: 'Naila', role: 'Sekretaris' },
  { name: 'Allysiah', role: 'Bendahara' },
  { name: 'Ayin', role: 'Kormater Medika' },
  { name: 'Ahmad', role: 'Kormater Saintek' },
  { name: 'Reza', role: 'Kormater Soshum' },
  { name: 'Gusti', role: 'Koor Public Relation' },
  { name: 'Aca', role: 'Public Relation' },
  { name: 'Nisa', role: 'Public Relation' },
  { name: 'Putra', role: 'Koor Medpro' },
  { name: 'Albani', role: 'Koor Lokotrans' },
  { name: 'Irfan', role: 'KormaSHE' },
  { name: 'Anjel', role: 'Koor HR' },
  { name: 'Fahrita', role: 'Sekretaris' },
  { name: 'Aliyya', role: 'Bendahara' },
  { name: 'Helmi', role: 'Medpro' },
  { name: 'Davina', role: 'Lokotrans' },
  { name: 'Sakila', role: 'Lokotrans' },
  { name: 'Salwa', role: 'Lokotrans' },
  { name: 'Nayla', role: 'Medpro' },
  { name: 'Nita', role: 'Lokotrans' },
  { name: 'Aini', role: 'Anggota Tim KKN' },
  { name: 'Yazid', role: 'Anggota Tim KKN' },
  { name: 'Lala', role: 'Anggota Tim KKN' },
  { name: 'Kiya', role: 'Anggota Tim KKN' },
]

export const people: Person[] = teamMembers.map(({ name, role }, index) => {
  const slug = name.toLowerCase()
  return {
    id: `person-${String(index + 1).padStart(3, '0')}`,
    slug,
    name,
    occupation: role,
    village: 'KKN-PPM UGM Periode II 2027',
    district: 'Kabupaten Bintan',
    shortBio: `${role} — KKN-PPM UGM Periode II 2027 (Bintan Berdikari).`,
    photo: {
      src: `/images/team/${slug}.jpg`,
      alt: `${name} — ${role}, Tim KKN Bintan Berdikari`,
      isPending: false,
    },
    status: 'published',
  }
})
