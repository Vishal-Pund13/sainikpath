import { MetadataRoute } from 'next'
import { SEED_ARTICLES, SEED_MENTORS } from '@/lib/data/seed'

const BASE_URL = 'https://sainikpath.in'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/knowledge`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/mentors`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/sessions`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/login`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE_URL}/signup`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
  ]

  const articleRoutes: MetadataRoute.Sitemap = SEED_ARTICLES.map((article) => ({
    url: `${BASE_URL}/knowledge/${article.slug}`,
    lastModified: new Date(article.published_at),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const mentorRoutes: MetadataRoute.Sitemap = SEED_MENTORS.map((mentor) => ({
    url: `${BASE_URL}/mentors/${mentor.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...articleRoutes, ...mentorRoutes]
}
