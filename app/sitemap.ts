import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/config'
import { baliActivities } from '@/lib/bali-activities'
import { SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/trips',
    ...siteConfig.trips.map((trip) => `/trips/${trip.id}`),
    '/private-trips',
    '/services/bali-activities',
    ...baliActivities.map((activity) => `/services/bali-activities/${activity.slug}`),
    '/about',
    '/contact',
  ]

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }))
}
