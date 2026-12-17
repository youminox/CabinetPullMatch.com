import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getCatalogItem } from "@/lib/amazon";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, SITE_URL, type ClusterDef } from "@/lib/site";
import type { ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  cluster,
  articles,
  page,
}: {
  cluster: ClusterDef;
  articles: ArticleCardDTO[];
  page: number;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const slice = articles.slice(start, start + ITEMS_PER_HUB_PAGE);
  const featuredProduct = getCatalogItem(cluster.defaultCatalogKey);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: cluster.shortName, item: `${SITE_URL}/${cluster.id}/` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-[#13110e] py-14 text-[#f2efe9]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-mono text-[11px] text-[#a8a29e]">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#e5c68f]">{cluster.shortName}</span>
          </nav>
          <span className="eyebrow text-[#e5c68f]">{cluster.eyebrow}</span>
          <h1 className="mt-2 max-w-4xl font-display text-3xl font-extrabold text-[#f5f1e6] sm:text-5xl">
            {cluster.name}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#c9c2b6] sm:text-base">
            {cluster.description}
          </p>
          <div className="mt-5 font-mono text-xs text-[#a8a29e]">
            {articles.length} published {articles.length === 1 ? "guide" : "guides"} · Page{" "}
            {safePage} of {totalPages}
          </div>
        </div>
      </section>

      <div className="wrap mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {slice.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="card group flex flex-col overflow-hidden"
              >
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
                  <div className="flex h-12 items-center justify-between border-b border-[#ece7df] bg-[#faf8f5] px-4 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                    <span>{art.type === "transactional" ? "Brand Comparison" : "Technical Guide"}</span>
                    <span className="text-[#78716c]">{art.readTime}</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4">
                  {art.requiresImage && art.image && (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                      Photo Comparison · {art.readTime}
                    </span>
                  )}
                  <h2 className="mt-1 font-display text-base font-bold leading-snug text-[#181614] group-hover:text-[#9e7332]">
                    {art.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57534e]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 font-mono text-[11px] font-bold text-[#181614] group-hover:text-[#9e7332]">
                    {art.type === "transactional" ? "Compare models →" : "Read guide →"}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {slice.length === 0 && (
            <div className="rounded-2xl border border-[#e5e0d8] bg-white p-8 text-center text-sm text-[#57534e]">
              No published guides in this hub yet. Check back soon as new guides unlock daily.
            </div>
          )}

          {/* Crawlable HTML pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              {safePage > 1 && (
                <Link
                  href={safePage === 2 ? `/${cluster.id}/` : `/${cluster.id}/page/${safePage - 1}/`}
                  className="btn btn-ghost px-4 py-2 text-xs"
                >
                  ← Previous
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={p === 1 ? `/${cluster.id}/` : `/${cluster.id}/page/${p}/`}
                  aria-current={p === safePage ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs font-bold ${
                    p === safePage
                      ? "bg-[#13110e] text-[#f5f1e6]"
                      : "border border-[#d6cfc4] bg-white text-[#181614] hover:border-[#13110e]"
                  }`}
                >
                  {p}
                </Link>
              ))}
              {safePage < totalPages && (
                <Link
                  href={`/${cluster.id}/page/${safePage + 1}/`}
                  className="btn btn-ghost px-4 py-2 text-xs"
                >
                  Next →
                </Link>
              )}
            </nav>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <AmazonProductCard product={featuredProduct} />
          <div className="rounded-2xl border border-[#e5e0d8] bg-white p-5">
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9e7332]">
              Browse All Hubs
            </div>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/${c.id}/`}
                    className={`block rounded-lg px-2.5 py-1.5 font-semibold transition-colors ${
                      c.id === cluster.id
                        ? "bg-[#13110e] text-[#f5f1e6]"
                        : "text-[#57534e] hover:bg-[#faf8f5] hover:text-[#181614]"
                    }`}
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
