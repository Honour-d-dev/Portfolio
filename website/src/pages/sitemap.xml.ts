import type { APIRoute } from 'astro';

type BlogPost = {
  url?: string;
  frontmatter: {
    pubDate: string;
    draft?: boolean;
  };
};

const escapeXml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString() ?? 'https://0xhonour.dev';
  const staticRoutes = ['/', '/work', '/projects/solrepr', '/blog'];
  const posts = Object.values(
    import.meta.glob('./blog/*.md', { eager: true }) as Record<string, BlogPost>
  ).filter((post) => !post.frontmatter.draft);

  const urls: Array<{ loc: string; lastmod?: string }> = [
    ...staticRoutes.map((route) => ({ loc: new URL(route, base).toString() })),
    ...posts.map((post) => ({
      loc: new URL(post.url ?? '/', base).toString(),
      lastmod: new Date(post.frontmatter.pubDate).toISOString().slice(0, 10)
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>${url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'content-type': 'application/xml; charset=utf-8'
    }
  });
};
