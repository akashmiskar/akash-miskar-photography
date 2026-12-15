import { getCategories } from '@/lib/data';
import { site } from '@/lib/site';

export default async function sitemap() {
  const categories = await getCategories();
  return [
    { url: site.url, lastModified: new Date(), priority: 1 },
    { url: `${site.url}/gallery`, lastModified: new Date(), priority: 0.9 },
    ...categories.map((c) => ({
      url: `${site.url}/gallery/${c.slug}`,
      lastModified: new Date(),
      priority: 0.8,
    })),
  ];
}
