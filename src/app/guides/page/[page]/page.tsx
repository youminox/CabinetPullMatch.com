import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  if (Number.isNaN(pageNum) || pageNum < 2) return {};
  return {
    title: `All Cabinet Hardware Guides — Page ${pageNum}`,
    description: `Page ${pageNum} of published cabinet hardware comparisons, hole-center measurement guides, hinge overlay charts, and installation manuals.`,
    alternates: { canonical: `${SITE_URL}/guides/page/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuidesPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  if (Number.isNaN(pageNum) || pageNum < 2) notFound();

  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * ITEMS_PER_HUB_PAGE;
  const slice = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  return (
    <div className="wrap py-12">
      <div className="border-b border-[#e5e0d8] pb-6">
        <span className="eyebrow">Directory · Page {pageNum} of {totalPages}</span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#181614]">
          All Published Hardware Guides — Page {pageNum}
        </h1>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card group flex flex-col p-4">
            <span className="font-mono text-[10px] font-bold uppercase text-[#9e7332]">
              {art.type === "transactional" ? "Comparison" : "Guide"} · {art.readTime}
            </span>
            <h2 className="mt-1.5 font-display text-sm font-bold leading-snug text-[#181614] group-hover:text-[#9e7332]">
              {art.title}
            </h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#57534e]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
        <Link
          href={pageNum === 2 ? "/guides/" : `/guides/page/${pageNum - 1}/`}
          className="btn btn-ghost px-4 py-2 text-xs"
        >
          ← Previous
        </Link>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Link
            key={p}
            href={p === 1 ? "/guides/" : `/guides/page/${p}/`}
            aria-current={p === pageNum ? "page" : undefined}
            className={`rounded-full px-3.5 py-2 font-mono text-xs font-bold ${
              p === pageNum
                ? "bg-[#13110e] text-[#f5f1e6]"
                : "border border-[#d6cfc4] bg-white text-[#181614] hover:border-[#13110e]"
            }`}
          >
            {p}
          </Link>
        ))}
        {pageNum < totalPages && (
          <Link href={`/guides/page/${pageNum + 1}/`} className="btn btn-ghost px-4 py-2 text-xs">
            Next →
          </Link>
        )}
      </nav>

      <div className="mt-12">
        <AmazonProductCard product={CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN} compact />
      </div>
    </div>
  );
}
