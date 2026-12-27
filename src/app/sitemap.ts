import { MetadataRoute } from 'next'
import { destinations } from '@/data/destinations'
import { stories } from '@/data/stories'
import { people } from '@/data/people'
import { foods } from '@/data/foods'
import { itineraries } from '@/data/itineraries'
import { isAktif } from '@/config/features'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bintan-berdikari.vercel.app'

  const staticRoutes = [
    '',
    '/explore',
    '/stories',
    '/people',
    '/food',
    '/map',
    '/itinerary',
    '/jurnal-kkn',
    '/about',
    '/program',
    '/galeri',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  const destinationRoutes = destinations.map((d) => ({
    url: `${baseUrl}/explore/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const storyRoutes = stories.map((s) => ({
    url: `${baseUrl}/stories/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const peopleRoutes = people.map((p) => ({
    url: `${baseUrl}/people/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const foodRoutes = foods.map((f) => ({
    url: `${baseUrl}/food/${f.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const itineraryRoutes = itineraries.map((i) => ({
    url: `${baseUrl}/itinerary/${i.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    ...staticRoutes,
    ...destinationRoutes,
    ...storyRoutes,
    ...peopleRoutes,
    ...foodRoutes,
    ...itineraryRoutes,
  ].filter((r) => isAktif(new URL(r.url).pathname))
}
