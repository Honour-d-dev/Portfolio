import type { APIRoute } from 'astro';

type BlogPost = {
  url?: string;
  frontmatter: {
    title: string;
    description: string;
    pubDate: string;
    draft?: boolean;
  };
};

const escapeXml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString() ?? 'https://0xhonour.dev';
  const posts = Object.values(
    import.meta.glob('./blog/*.md', { eager: true }) as Record<string, BlogPost>
  )
    .filter((post) => !post.frontmatter.draft)
    .sort((a, b) => Date.parse(b.frontmatter.pubDate) - Date.parse(a.frontmatter.pubDate));

  const items = posts
    .map((post) => {
      const url = new URL(post.url ?? '/', base).toString();
      return `    <item>
      <title>${escapeXml(post.frontmatter.title)}</title>
      <description>${escapeXml(post.frontmatter.description)}</description>
      <link>${escapeXml(url)}</link>
      <guid>${escapeXml(url)}</guid>
      <pubDate>${new Date(post.frontmatter.pubDate).toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>0xHonour technical writing</title>
    <description>Smart contract security, Solidity semantics, static analysis, Rust, and language-server engineering.</description>
    <link>${escapeXml(base)}</link>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8'
    }
  });
};
