import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://huurbaken-rust.vercel.app';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/nl/admin', '/en/admin'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
