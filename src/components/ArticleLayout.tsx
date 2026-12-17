import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { getCatalogItem } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { slugifyHeading, type ArticleCardDTO, type ArticleData } from "@/lib/types";

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = Boolean(article.type === "transactional" && article.requiresImage && article.image);
  const fallbackProduct = getCatalogItem(cluster?.defaultCatalogKey || "AMEROCK_STATURE_5IN");

  const tocItems = [
    ...(article.type === "transactional" && article.comparisonTable
      ? [{ id: "comparison-table", label: "Quick Brand & Model Comparison" }]
      : []),
    ...(article.type === "transactional" && article.products && article.products.length > 0
      ? [{ id: "model-reviews", label: "In-Depth Model Reviews" }]
      : []),
    ...article.sections.map((s) => ({
      id: s.id || slugifyHeading(s.heading),
      label: s.heading,
    })),
    ...(article.buyersGuide ? [{ id: "buyers-guide", label: article.buyersGuide.heading }] : []),
    ...(article.faqs && article.faqs.length > 0 ? [{ id: "faqs", label: "Frequently Asked Questions" }] : []),
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...(cluster
        ? [{ "@type": "ListItem", position: 2, name: cluster.shortName, item: `${SITE_URL}/${cluster.id}/` }]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: `${SITE_URL}/${article.slug}/`,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${SITE_URL}/${article.slug}/`,
    ...(hasPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Editorial Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };

  const itemListJsonLd =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: article.products.length,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      {/* Affiliate transparency bar */}
      <div className="border-b border-[#e5e0d8] bg-[#f5f1e6] py-2 text-center font-mono text-[11px] text-[#57534e]">
        <div className="wrap">
          Affiliate Disclosure: {SITE_NAME}.com earns from qualifying Amazon purchases at no extra
          cost to you.{" "}
          <Link href="/affiliate-disclosure/" className="font-semibold text-[#181614] underline">
            Learn more
          </Link>
        </div>
      </div>

      {/* Article Header (Two clean variants: With Verified Photo vs Architectural Typographic) */}
      <header className={hasPhoto ? "bg-[#13110e] py-12 text-[#f2efe9]" : "border-b border-[#e5e0d8] bg-white py-12 text-[#181614]"}>
        <div className="wrap">
          <nav aria-label="Breadcrumb" className={`mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] ${hasPhoto ? "text-[#a8a29e]" : "text-[#78716c]"}`}>
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:underline">{cluster.shortName}</Link>
                <span>/</span>
              </>
            )}
            <span className={hasPhoto ? "text-[#e5c68f]" : "text-[#181614]"}>
              {article.type === "transactional" ? "Comparison" : "Guide"}
            </span>
          </nav>

          <div className={hasPhoto ? "grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]" : "max-w-4xl"}>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                  hasPhoto
                    ? "bg-[#c89b54] text-[#181614]"
                    : "bg-[#13110e] text-[#e5c68f]"
                }`}>
                  {article.type === "transactional" ? "Product Comparison" : "Technical Guide"}
                </span>
                {cluster && (
                  <span className={`font-mono text-[11px] ${hasPhoto ? "text-[#d6d0c4]" : "text-[#57534e]"}`}>
                    {cluster.eyebrow}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem]">
                {article.title}
              </h1>

              <p className={`mt-3 text-sm leading-relaxed sm:text-base ${hasPhoto ? "text-[#c9c2b6]" : "text-[#57534e]"}`}>
                {article.metaDescription}
              </p>

              <div className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] ${hasPhoto ? "text-[#a8a29e]" : "text-[#78716c]"}`}>
                <span>Updated: {article.updatedAt}</span>
                <span>·</span>
                <span>{article.readTime}</span>
                <span>·</span>
                <span>{article.wordCount.toLocaleString()} words</span>
                <span>·</span>
                <span>By {SITE_NAME} Editorial Team</span>
              </div>

              {/* Clean CSS Spec Badges (replaces empty image slots on non-photo pages) */}
              {article.specBadge && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {Object.entries(article.specBadge)
                    .filter(([, v]) => Boolean(v))
                    .map(([k, v]) => (
                      <div
                        key={k}
                        className={`rounded-xl border px-3 py-1.5 font-mono text-[10px] ${
                          hasPhoto
                            ? "border-white/15 bg-white/5 text-[#f5f1e6]"
                            : "border-[#e5e0d8] bg-[#faf8f5] text-[#181614]"
                        }`}
                      >
                        <span className="uppercase opacity-65">{k.replace(/([A-Z])/g, " $1")}: </span>
                        <span className="font-bold">{v}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1b1713] shadow-2xl">
                <img
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  width={article.imageWidth || 840}
                  height={article.imageHeight || 560}
                  className="aspect-[3/2] h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky TOC Sidebar */}
      <div className="wrap mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_310px] lg:items-start">
        <article className="min-w-0 space-y-10">
          {/* Quick Verdict / Direct Answer Box */}
          <section className="rounded-2xl border-l-4 border-[#c89b54] bg-[#f5f1e6] p-5 sm:p-6">
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9e7332]">
              {article.type === "transactional" ? "Quick Verdict" : "Direct Answer"}
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#181614] sm:text-base">
              {article.directAnswer}
            </p>
          </section>

          {/* Above-the-Fold Comparison Table (Transactional) */}
          {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
            <section id="comparison-table" className="scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-[#181614]">
                {article.comparisonTable.caption || "Side-by-Side Brand & Model Comparison"}
              </h2>
              <div className="prose-table-wrap mt-4">
                <table className="prose-table">
                  <thead>
                    <tr>
                      {(article.comparisonTable.headers || []).map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.comparisonTable.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={ci === 0 ? "font-bold text-[#181614]" : ""}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* In-Depth Product Reviews (Transactional) */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="model-reviews" className="scroll-mt-24 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-[#181614]">
                In-Depth Brand &amp; Model Reviews
              </h2>
              {article.products.map((prod, idx) => (
                <div
                  key={prod.name}
                  className="rounded-3xl border border-[#e5e0d8] bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#13110e] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#e5c68f]">
                      #{idx + 1} · {prod.badge || "Verified Pick"}
                    </span>
                    {prod.priceRange && (
                      <span className="font-mono text-xs font-bold text-[#57534e]">
                        {prod.priceRange}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-[#181614]">
                    {prod.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#9e7332]">
                    Best for: {prod.bestFor}
                  </p>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {prod.keySpecs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-lg border border-[#e5e0d8] bg-[#faf8f5] px-2.5 py-1 font-mono text-[10px] font-medium text-[#292524]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-[#292524]">{prod.analysis}</p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-900">
                        Pros
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-emerald-950">
                        {(prod.pros || []).map((p) => (
                          <li key={p}>+ {p}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-900">
                        Cons
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-rose-950">
                        {(prod.cons || []).map((c) => (
                          <li key={c}>− {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ece7df] pt-4">
                    <span className="font-mono text-[10px] text-[#78716c]">
                      {[prod.centerToCenter, prod.material, prod.finish].filter(Boolean).join(" · ") ||
                        "Check live finishes & multi-packs"}
                    </span>
                    <AmazonButton
                      target={{
                        queryUS: prod.queryUS,
                        queryES: prod.queryES,
                        asinUS: prod.asinUS,
                        asinES: prod.asinES,
                      }}
                      label={`Check ${prod.name.split(" ").slice(0, 2).join(" ")} on Amazon`}
                      className="btn btn-amazon px-4 py-2 text-xs"
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Body Sections */}
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={`${secId}-${idx}`} id={secId} className="scroll-mt-24 space-y-4">
                {sec.level === 3 ? (
                  <h3 className="font-display text-xl font-bold text-[#181614]">{sec.heading}</h3>
                ) : (
                  <h2 className="font-display text-2xl font-extrabold text-[#181614]">
                    {sec.heading}
                  </h2>
                )}
                {(sec.paragraphs || []).map((p, pi) => (
                  <p key={pi} className="text-sm leading-relaxed text-[#292524] sm:text-[15.5px]">
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 rounded-2xl border border-[#e5e0d8] bg-white p-5 text-sm text-[#292524]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c89b54]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="rounded-2xl border border-[#d6cfc4] bg-[#faf6ee] p-4">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                      {sec.callout.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#292524] sm:text-sm">
                      {sec.callout.text}
                    </p>
                  </div>
                )}
                {sec.table && sec.table.rows.length > 0 && (
                  <div className="prose-table-wrap">
                    <table className="prose-table">
                      <thead>
                        <tr>
                          {(sec.table.headers || []).map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci} className={ci === 0 ? "font-semibold" : ""}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            );
          })}

          {/* Contextual Amazon Card inside Informational articles (ensures every article has >=1 real Amazon brand/model card) */}
          {article.type === "informational" && (
            <section className="space-y-4">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9e7332]">
                Recommended Hardware for This Project
              </div>
              {article.products && article.products.length > 0 ? (
                <div className="space-y-4">
                  {article.products.slice(0, 2).map((p) => (
                    <div key={p.name} className="rounded-2xl border border-[#dfd8cc] bg-white p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[#13110e] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#e5c68f]">
                          {p.badge || "Editor Pick"}
                        </span>
                        {p.priceRange && (
                          <span className="font-mono text-xs font-semibold text-[#57534e]">
                            {p.priceRange}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-[#181614]">{p.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#57534e]">{p.analysis}</p>
                      <div className="mt-3">
                        <AmazonButton
                          target={{ queryUS: p.queryUS, queryES: p.queryES }}
                          label="Check Price on Amazon"
                          className="btn btn-amazon px-4 py-2 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <AmazonProductCard product={fallbackProduct} />
              )}
            </section>
          )}

          {/* Buyer's Guide (Transactional) */}
          {article.buyersGuide && (
            <section id="buyers-guide" className="scroll-mt-24 rounded-3xl border border-[#e5e0d8] bg-white p-6 sm:p-7">
              <h2 className="font-display text-2xl font-extrabold text-[#181614]">
                {article.buyersGuide.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#292524]">
                {(article.buyersGuide.paragraphs || []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="faqs" className="scroll-mt-24 space-y-3">
              <h2 className="font-display text-2xl font-extrabold text-[#181614]">
                Frequently Asked Questions
              </h2>
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#e5e0d8] bg-white p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#181614]">
                    <span>{faq.question}</span>
                    <span className="font-mono text-lg text-[#9e7332] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534e]">{faq.answer}</p>
                </details>
              ))}
            </section>
          )}

          {/* E-E-A-T Editorial Box */}
          <section className="rounded-2xl border border-[#e5e0d8] bg-[#f5f1e6] p-5 text-xs leading-relaxed text-[#57534e]">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#181614]">
              About the {SITE_NAME} Editorial Team
            </div>
            <p className="mt-1.5">
              Every measurement chart, screw-thread spec, and Amazon brand comparison on{" "}
              {SITE_NAME}.com is cross-checked against manufacturer spec sheets (Amerock, Blum,
              Accuride, Knape &amp; Vogt, Franklin Brass, Kreg, and True Position Tools). Published
              by {LEGAL_OWNER.name}.{" "}
              <Link href="/about/" className="font-semibold text-[#181614] underline">
                Read our full evaluation methodology →
              </Link>
            </p>
          </section>
        </article>

        {/* Sticky Sidebar: TOC + Interactive Tool CTA + Related Published Articles */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          {tocItems.length > 0 && (
            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-[#e5e0d8] bg-white p-5"
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9e7332]">
                On This Page
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block leading-snug text-[#57534e] transition-colors hover:text-[#181614] hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="rounded-2xl border border-[#2a231b] bg-[#13110e] p-5 text-[#f2efe9]">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c89b54]">
              Free Interactive Tools
            </div>
            <h3 className="mt-1.5 font-display text-base font-bold text-[#f5f1e6]">
              Check Fit &amp; Price Your Kitchen
            </h3>
            <p className="mt-1 text-xs text-[#bdb6aa]">
              Verify metric/imperial hole centers, exact #8-32 screw lengths, and 3-tier Amazon
              multi-pack totals.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link href="/#matcher" className="btn btn-brass py-2 text-xs">
                Hole-Center Matcher →
              </Link>
              <Link href="/#budget-calculator" className="rounded-full border border-white/20 px-4 py-2 text-center font-display text-xs font-bold text-[#f5f1e6] hover:bg-white/10">
                Budget Calculator
              </Link>
            </div>
          </div>

          <AmazonProductCard product={fallbackProduct} compact />

          {related.length > 0 && (
            <div className="rounded-2xl border border-[#e5e0d8] bg-white p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9e7332]">
                Related Published Guides
              </div>
              <ul className="mt-3 space-y-3">
                {related.map((r) => (
                  <li key={r.slug} className="border-b border-[#f0ece5] pb-2.5 last:border-none last:pb-0">
                    <Link
                      href={`/${r.slug}/`}
                      className="block text-xs font-bold leading-snug text-[#181614] hover:text-[#9e7332]"
                    >
                      {r.title}
                    </Link>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase text-[#78716c]">
                      {r.type === "transactional" ? "Comparison" : "Guide"} · {r.readTime}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
