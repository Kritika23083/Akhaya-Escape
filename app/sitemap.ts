import { MetadataRoute } from 'next';
import prisma from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  // Fetch approved stays for dynamic URLs
  const stays = await prisma.stay.findMany({
    where: { 
      status: 'ACTIVE',
      approvalStatus: 'APPROVED'
    },
    select: {
      slug: true,
      updatedAt: true,
    },
  });

  const stayUrls = stays.map((stay) => ({
    url: `${baseUrl}/explore/${stay.slug}`,
    lastModified: stay.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Add static routes
  const staticRoutes = [
    '',
    '/explore',
    '/about',
    '/concierge',
    '/host',
    '/contact',
    '/trust'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return [...staticRoutes, ...stayUrls];
}
