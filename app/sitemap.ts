import type { MetadataRoute } from 'next';
import { projects, siteUrl } from '@/content/portfolio';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return ['/', '/about/', '/contact/', '/recruiter/', ...projects.map(item => '/projects/' + item.slug + '/')].map(path => ({ url: siteUrl + path }));
}
