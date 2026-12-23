import type { MetadataRoute } from "next";
import { getPublishedArticleIndex, getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const published = getPublishedArticleIndex();
  const latestArticleDate = published.reduce(
    (acc, a) => {
      const d = a.updatedAt || a.releaseAt;
      return d > acc ? d : acc;
    },
    LAUNCH_DATE_ISO
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: latestArticleDate, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/matcher/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/budget-calculator/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/guides/`, lastModified: latestArticleDate, changeFrequency: "daily", priority: 0.85 },
    { url: `${SITE_URL}/about/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/affiliate-disclosure/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
  ];

  const guidesPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  for (let p = 2; p <= guidesPages; p++) {
    staticRoutes.push({
      url: `${SITE_URL}/guides/page/${p}/`,
      lastModified: latestArticleDate,
      changeFrequency: "daily",
      priority: 0.65,
    });
  }

  const clusterRoutes: MetadataRoute.Sitemap = [];
  for (const c of CLUSTERS) {
    const clusterArts = getPublishedArticlesByCluster(c.id);
    const clusterLastMod = clusterArts.reduce(
      (acc, a) => {
        const d = a.updatedAt || a.releaseAt;
        return d > acc ? d : acc;
      },
      LAUNCH_DATE_ISO
    );
    clusterRoutes.push({
      url: `${SITE_URL}/${c.id}/`,
      lastModified: clusterLastMod,
      changeFrequency: "daily",
      priority: 0.8,
    });
    const pages = Math.max(1, Math.ceil(clusterArts.length / ITEMS_PER_HUB_PAGE));
    for (let p = 2; p <= pages; p++) {
      clusterRoutes.push({
        url: `${SITE_URL}/${c.id}/page/${p}/`,
        lastModified: clusterLastMod,
        changeFrequency: "daily",
        priority: 0.6,
      });
    }
  }

  const articleRoutes: MetadataRoute.Sitemap = published.map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.updatedAt || a.releaseAt,
    changeFrequency: "monthly",
    priority: a.type === "transactional" ? (a.requiresImage ? 0.9 : 0.8) : 0.7,
  }));

  return [...staticRoutes, ...clusterRoutes, ...articleRoutes];
}
