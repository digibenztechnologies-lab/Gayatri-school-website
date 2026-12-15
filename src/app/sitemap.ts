import type { MetadataRoute } from 'next';
import { metadataByPage } from '@/data/school';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL;
  if (!origin) return [];
  return ['', ...Object.keys(metadataByPage)].map(path => ({ url: new URL(`/${path}`, origin).href }));
}
