import { site } from '@/lib/site';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/studio', '/api/'] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
