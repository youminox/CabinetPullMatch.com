import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const pageNum = parseInt(page, 10);
  if (!cluster || Number.isNaN(pageNum) || pageNum < 2) return {};

  return {
    title: `${cluster.shortName} — Page ${pageNum}`,
    description: `${cluster.description} (Page ${pageNum})`,
    alternates: { canonical: `${SITE_URL}/${cluster.id}/page/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const pageNum = parseInt(page, 10);
  if (!cluster || Number.isNaN(pageNum) || pageNum < 2) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  return <ClusterHubView cluster={cluster} articles={articles} page={pageNum} />;
}
