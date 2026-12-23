import { NextResponse } from "next/server";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ group: string }> }
) {
  const { group } = await context.params;
  const clean = group.replace(/\.xml$/, "");

  const urls: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];

  if (clean === "pages") {
    urls.push(
      { loc: `${SITE_URL}/`, lastmod: LAUNCH_DATE_ISO, changefreq: "daily", priority: "1.0" },
      { loc: `${SITE_URL}/matcher/`, lastmod: LAUNCH_DATE_ISO, changefreq: "weekly", priority: "0.9" },
      { loc: `${SITE_URL}/budget-calculator/`, lastmod: LAUNCH_DATE_ISO, changefreq: "weekly", priority: "0.9" },
      { loc: `${SITE_URL}/guides/`, lastmod: LAUNCH_DATE_ISO, changefreq: "daily", priority: "0.8" },
      { loc: `${SITE_URL}/about/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.5" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.6" },
      { loc: `${SITE_URL}/contact/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.4" },
      { loc: `${SITE_URL}/privacy-policy/`, lastmod: LAUNCH_DATE_ISO, changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/terms-of-service/`, lastmod: LAUNCH_DATE_ISO, changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/affiliate-disclosure/`, lastmod: LAUNCH_DATE_ISO, changefreq: "yearly", priority: "0.3" }
    );
    for (const c of CLUSTERS) {
      urls.push({
        loc: `${SITE_URL}/${c.id}/`,
        lastmod: LAUNCH_DATE_ISO,
        changefreq: "daily",
        priority: "0.8",
      });
    }
  } else {
    const cluster = getClusterById(clean);
    if (!cluster) {
      return new NextResponse("Not Found", { status: 404 });
    }
    const published = getPublishedArticlesByCluster(cluster.id);
    for (const art of published) {
      urls.push({
        loc: `${SITE_URL}/${art.slug}/`,
        lastmod: art.updatedAt || art.releaseAt,
        changefreq: "monthly",
        priority: art.type === "transactional" ? "0.8" : "0.7",
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
