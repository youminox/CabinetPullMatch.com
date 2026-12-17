import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "All Published Cabinet Hardware Guides & Brand Comparisons",
  description:
    "Browse every published cabinet pull buying guide, hole-center measurement chart, hinge overlay manual, drawer slide review, and drilling jig comparison.",
  alternates: { canonical: `${SITE_URL}/guides/` },
  robots: { index: true, follow: true },
};

export default function GuidesPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const slice = articles.slice(0, ITEMS_PER_HUB_PAGE);

  return (
    <div className="wrap py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e5e0d8] pb-6">
        <div>
          <span className="eyebrow">Complete Published Directory</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
            All Cabinet Hardware Guides &amp; Comparisons
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#57534e]">
            Showing {slice.length} of {articles.length} published guides · New guides unlock daily.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}/`}
              className="rounded-full border border-[#d6cfc4] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#181614] hover:border-[#13110e] hover:bg-[#13110e] hover:text-[#f5f1e6]"
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card group flex flex-col overflow-hidden">
            {art.type === "transactional" && art.requiresImage && art.image ? (
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#13110e]">
                <img
                  src={art.image}
                  alt={art.imageAlt || art.title}
                  width={art.imageWidth || 840}
                  height={art.imageHeight || 560}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ) : (
              <div className="flex h-10 items-center justify-between border-b border-[#ece7df] bg-[#faf8f5] px-4 font-mono text-[10px] font-bold uppercase text-[#9e7332]">
                <span>{art.type === "transactional" ? "Comparison" : "Guide"}</span>
                <span className="text-[#78716c]">{art.readTime}</span>
              </div>
            )}
            <div className="flex flex-1 flex-col p-4">
              <h2 className="font-display text-sm font-bold leading-snug text-[#181614] group-hover:text-[#9e7332]">
                {art.title}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#57534e]">{art.metaDescription}</p>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={p === 1 ? "/guides/" : `/guides/page/${p}/`}
              aria-current={p === 1 ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 font-mono text-xs font-bold ${
                p === 1
                  ? "bg-[#13110e] text-[#f5f1e6]"
                  : "border border-[#d6cfc4] bg-white text-[#181614] hover:border-[#13110e]"
              }`}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <AmazonProductCard product={CABINET_HARDWARE_CATALOG.RAVINTE_30PACK_5IN} compact />
        <AmazonProductCard product={CABINET_HARDWARE_CATALOG.KREG_KHI_PULL_PRO} compact />
      </div>
    </div>
  );
}
