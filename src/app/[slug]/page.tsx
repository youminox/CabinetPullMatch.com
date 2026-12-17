import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import ClusterHubView from "@/components/ClusterHubView";
import {
  getAllRenderableSlugs,
  getArticleBySlug,
  getPublishedArticlesByCluster,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const clusterParams = CLUSTERS.map((c) => ({ slug: c.id }));
  const articleParams = getAllRenderableSlugs().map((slug) => ({ slug }));
  return [...clusterParams, ...articleParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const cluster = getClusterById(slug);
  if (cluster) {
    return {
      title: cluster.name,
      description: cluster.description,
      alternates: { canonical: `${SITE_URL}/${cluster.id}/` },
      robots: { index: true, follow: true },
    };
  }

  const article = getArticleBySlug(slug);
  if (!article) return {};

  const published = isArticlePublished(article);
  const ogImages =
    article.type === "transactional" && article.requiresImage && article.image
      ? [{ url: `${SITE_URL}${article.image}`, width: article.imageWidth || 840, height: article.imageHeight || 560, alt: article.imageAlt || article.title }]
      : undefined;

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/${article.slug}/`,
    },
    robots: published ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/${article.slug}/`,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: ogImages ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
      ...(ogImages ? { images: [ogImages[0].url] } : {}),
    },
  };
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cluster = getClusterById(slug);
  if (cluster) {
    const articles = getPublishedArticlesByCluster(cluster.id);
    return <ClusterHubView cluster={cluster} articles={articles} page={1} />;
  }

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedPublishedArticles(article, 6);
  return <ArticleLayout article={article} related={related} />;
}
