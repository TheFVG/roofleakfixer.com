import { SEO_PAGES, getSitemapLastModifiedIso, normalizedSiteUrl } from "@/lib/site-data";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const siteUrl = normalizedSiteUrl();
  const lastmod = getSitemapLastModifiedIso();

  const urls = new Set<string>([
    `${siteUrl}/`,
    `${siteUrl}/services`,
    `${siteUrl}/blog`,
    ...SEO_PAGES.map((page) => `${siteUrl}${page.pageSlug}`),
  ]);

  const xmlItems = [...urls]
    .map(
      (url) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlItems}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}