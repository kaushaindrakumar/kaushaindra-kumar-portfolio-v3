import type { Metadata } from 'next';
import { profile, siteUrl } from '@/content/portfolio';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return { title, description, ...(siteUrl && { alternates: { canonical: path } }), openGraph: {
    title: title + ' | ' + profile.name, description, type: 'website',
    ...(siteUrl && { url: path, images: [path.startsWith('/projects/nexusqueue/') ? '/assets/overview.png' : '/assets/portrait.jpg'] }),
  } };
}
