import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string, locale = 'id-ID'): string {
  if (dateString.startsWith('[')) return dateString
  try {
    return new Date(dateString).toLocaleDateString(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateString
  }
}

export function readingTimeText(minutes: number): string {
  return `${minutes} menit baca`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export const categoryLabels: Record<string, string> = {
  alam: 'Alam',
  budaya: 'Budaya',
  kuliner: 'Kuliner',
  sejarah: 'Sejarah',
  umkm: 'UMKM',
  ekowisata: 'Ekowisata',
  desa: 'Desa',
  aktivitas: 'Aktivitas',
  people: 'Manusia',
  culture: 'Budaya',
  food: 'Kuliner',
  nature: 'Alam',
  history: 'Sejarah',
  community: 'Komunitas',
  'kkn-journal': 'Jurnal KKN',
  beaches: 'Pantai',
  heritage: 'Warisan Budaya',
}

export const categoryColors: Record<string, string> = {
  alam: 'bg-mangrove-100 text-mangrove-800',
  budaya: 'bg-ocean-100 text-ocean-800',
  kuliner: 'bg-sand-200 text-sand-800',
  sejarah: 'bg-ocean-100 text-ocean-900',
  umkm: 'bg-seafoam-100 text-seafoam-800',
  ekowisata: 'bg-mangrove-100 text-mangrove-700',
  desa: 'bg-sand-100 text-sand-700',
  aktivitas: 'bg-seafoam-100 text-seafoam-700',
  people: 'bg-ocean-100 text-ocean-800',
  culture: 'bg-ocean-100 text-ocean-800',
  food: 'bg-sand-200 text-sand-800',
  nature: 'bg-mangrove-100 text-mangrove-800',
  history: 'bg-ocean-100 text-ocean-900',
  community: 'bg-seafoam-100 text-seafoam-800',
  'kkn-journal': 'bg-sand-100 text-sand-700',
}
