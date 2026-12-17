import type { Metadata } from "next";
import Link from "next/link";
import ChefStackHero from "@/components/ChefStackHero";
import HardwareMatcher from "@/components/HardwareMatcher";
import KitchenBudgetCalculator from "@/components/KitchenBudgetCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Cabinet Pull Matcher, Reviews & Kitchen Budget Calculator`,
  description:
    "Match compatible cabinet pulls, knobs, hinges, and drawer slides by exact center-to-center hole spacing, compare real Amazon brands, and calculate your whole-kitchen budget.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  '3" = 76 mm Exact Drop-In',
  '3-3/4" = 96 mm (NOT 4" / 102 mm)',
  '5-1/16" = 128 mm Modern Standard',
  '6-5/16" = 160 mm Wide Drawers',
  '7-9/16" = 192 mm · 8-13/16" = 224 mm',
  "1/3 Drawer Width Proportion Rule",
  "#8-32 UNC Imperial vs M4 Metric",
  "Blum Compact 38N & TANDEM 563H",
];

const TICKER_ROW_2 = [
  "Amerock · Franklin Brass · Hickory Hardware",
  "Ravinte · Asidrama · Goldenwarm · Cosmas",
  "Blum · Salice · Grass · Accuride · Knape & Vogt",
  "Kreg KHI-PULL-PRO · True Position TP-1934",
  "Zero Redrill Vintage 3-1/2\" & 4-1/2\" Retrofits",
  "Delta Champagne Bronze Finish Matching",
  "+10% Same-Dye-Lot Whole-Kitchen Buffer",
];

const HOME_FAQS = [
  {
    q: "How do I measure existing cabinet pull holes accurately?",
    a: "Remove one pull and measure straight from the center of the left screw hole to the center of the right screw hole (center-to-center, or CC)—never from the outer edges of the handle. Most US cabinets use 3\" (76mm), 3-3/4\" (96mm), or 5-1/16\" (128mm). Always double-check 3-3/4\" (96mm) vs 4\" (101.6mm), as they look nearly identical by eye but will not fit each other's holes.",
  },
  {
    q: "Can I replace 3-1/2\" or 4-1/2\" vintage cabinet pulls without drilling new holes?",
    a: "Yes. Adjustable-post pulls like the Franklin Brass Adjusta-Pull have sliding rear threaded posts spanning 1-3/8\" to 4\" center-to-center. Alternatively, install beveled escutcheon backplates (such as Cosmas or Amerock backplates) behind a standard 3\", 3-3/4\", or 5\" pull to conceal the old bores and paint shadows completely.",
  },
  {
    q: "What screw length do I need for kitchen cabinet doors versus drawers?",
    a: "Standard 3/4\" (19mm) cabinet doors take a 1\" (25mm) #8-32 machine screw (included with nearly every pull). Drawer fronts with a separate 3/4\" decorative face screwed onto a 5/8\"–3/4\" drawer box total 1-3/8\" to 1-1/2\" thick—requiring 1-1/2\" or 1-3/4\" #8-32 breakaway machine screws.",
  },
  {
    q: "How much does it cost to replace all cabinet hardware in an average US kitchen?",
    a: "An average 35-to-40-piece kitchen costs roughly $65–$110 using budget single-batch multi-packs (Ravinte, Cosmas, Probrico), $180–$320 with designer mid-range zinc hardware (Amerock, Franklin Brass, Asidrama, Goldenwarm), and $450–$950+ for heavy solid brass pulls paired with Blum BLUMOTION soft-close hinges and undermount slides.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Interactive cabinet pull hole-center matcher, whole-kitchen hardware renovation budget calculator, and real Amazon brand comparisons.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. SIGNATURE CHEF STACK DARK-STUDIO INTERACTIVE HERO */}
      <ChefStackHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION MARQUEE TICKER (prunex1.com 60fps engine) */}
      <div className="border-y border-[#e5e0d8] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#181614]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#c89b54]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2.5" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9e7332]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#181614]/45" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE TOOL #1: HOLE-CENTER COMPATIBILITY MATCHER */}
      <HardwareMatcher />

      {/* 4. MANDATORY FEATURED VISUAL GALLERY: 20 TRANSACTIONAL ARTICLES WITH VERIFIED <100 KB WEBP PHOTOS ONLY */}
      {photoComparisons.length > 0 && (
        <section id="featured-reviews" className="border-y border-[#e5e0d8] bg-white py-16">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Flagship Photo Comparisons · Real Amazon Models</span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
                  Featured Cabinet Hardware Buying Guides
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#57534e]">
                  Side-by-side comparisons of real Amazon brands and series across hole-center
                  sizes, finishes, concealed hinges, undermount slides, drilling jigs, and
                  whole-kitchen bundles.
                </p>
              </div>
              <Link href="/guides/" className="btn btn-ghost text-xs">
                Browse All {published.length} Live Guides →
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="card group flex flex-col overflow-hidden"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#13110e]">
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                      Verified Comparison · {art.readTime}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#181614] group-hover:text-[#9e7332]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57534e]">
                      {art.metaDescription}
                    </p>
                    <div className="mt-auto pt-3 font-mono text-[11px] font-bold text-[#181614] group-hover:text-[#9e7332]">
                      Compare brands &amp; specs →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. INTERACTIVE TOOL #2: WHOLE-KITCHEN HARDWARE BUDGET CALCULATOR */}
      <KitchenBudgetCalculator />

      {/* 6. SIX SEMANTIC CLUSTER / SILO HUBS (MAX 3 CLICKS TO EVERY PUBLISHED URL) */}
      <section className="wrap py-14">
        <div className="mb-8">
          <span className="eyebrow">Explore by Hardware Category</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
            6 Dedicated Cabinetry Hardware Hubs
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => {
            const count = clusterCounts.get(c.id) || 0;
            return (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                data-reveal
                className="card group flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                      {c.eyebrow}
                    </span>
                    <span className="rounded-full bg-[#f5f1e6] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#181614]">
                      {count} live
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-extrabold text-[#181614] group-hover:text-[#9e7332]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534e]">{c.description}</p>
                </div>
                <div className="mt-5 font-mono text-xs font-bold text-[#181614] group-hover:text-[#9e7332]">
                  Open {c.shortName} hub →
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. ESSENTIAL INSTALLATION & MEASUREMENT GUIDES + FLAGSHIP AMAZON PICKS */}
      {featuredInfo.length > 0 && (
        <section className="wrap py-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="eyebrow">Technical Measurement &amp; Install Guides</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#181614] sm:text-3xl">
                Measure Once, Drill Zero Crooked Holes
              </h2>
              <div className="mt-5 space-y-3">
                {featuredInfo.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/${art.slug}/`}
                    className="card block p-4"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                      Technical Guide · {art.readTime} · {art.wordCount.toLocaleString()} words
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[#181614]">
                      {art.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#57534e]">{art.metaDescription}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <span className="eyebrow">Most-Recommended Amazon Kits</span>
              <AmazonProductCard product={CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN} />
              <AmazonProductCard product={CABINET_HARDWARE_CATALOG.KREG_KHI_PULL_PRO} compact />
              <AmazonProductCard product={CABINET_HARDWARE_CATALOG.BLUM_COMPACT_38N} compact />
            </div>
          </div>
        </section>
      )}

      {/* 8. EDITORIAL METHODOLOGY (E-E-A-T) & HOME FAQS */}
      <section className="wrap py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#2a231b] bg-[#13110e] p-7 text-[#f2efe9]">
            <span className="eyebrow text-[#e5c68f]">E-E-A-T &amp; Research Standards</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#f5f1e6]">
              How We Research &amp; Evaluate Cabinet Hardware
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#c9c2b6] sm:text-sm">
              {SITE_DOMAIN} never lists generic unbranded placeholders. Every guide checks official
              manufacturer engineering sheets (center-to-center tolerances, projection depth, screw
              thread pitch, base metallurgy, dynamic slide lb ratings, and 35mm hinge cup bore
              dimensions) against verified US buyer feedback and multi-pack dye-lot consistency.
            </p>
            <div className="mt-5">
              <Link href="/about/" className="btn btn-brass px-5 py-2.5 text-xs">
                Read Full Methodology →
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold text-[#181614]">
              Common Cabinet Hardware Questions
            </h2>
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[#e5e0d8] bg-white p-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-sm font-bold text-[#181614]">
                  <span>{faq.q}</span>
                  <span className="font-mono text-base text-[#9e7332] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-[#57534e]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
