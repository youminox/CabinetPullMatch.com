import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — CabinetPullMatch.com Owner`,
  description: `Official ownership, editorial governance, entrepreneurial credentials, and direct publisher contact for Carlos Eden Lingan Borja (Charlie Lingan), owner of ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  robots: { index: true, follow: true },
  openGraph: {
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet the founder, legal owner, and editorial director behind ${SITE_DOMAIN}'s cabinet pull hole-center matcher, hinge guides, and kitchen hardware budget tools.`,
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    siteName: SITE_NAME,
    type: "profile",
  },
};

const ownerJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `Carlos Eden Lingan Borja — Publisher of ${SITE_DOMAIN}`,
  url: `${SITE_URL}/carlos-eden-lingan-borja/`,
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director",
    description:
      "Digital entrepreneur and publisher of CabinetPullMatch.com, focused on cabinet pull hole-center compatibility, screw sizing, concealed hinges, drawer slides, and whole-kitchen remodel budgets.",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerJsonLd) }}
      />

      {/* Variant 2: Dark Studio Hero + Editorial Spec Receipt Dossier */}
      <section className="studio-hero py-14 sm:py-18">
        <div className="studio-hero-grain" aria-hidden="true" />
        <div className="wrap relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c89b54]/40 bg-[#c89b54]/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#e5c68f]">
                CabinetPullMatch.com Official Ownership &amp; E-E-A-T Notice
              </span>
              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#f5f1e6] sm:text-5xl">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#d6d0c4] sm:text-lg">
                <strong className="text-[#e5c68f]">CabinetPullMatch.com</strong> is legally owned
                and directed by{" "}
                <strong className="text-[#f5f1e6]">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>{" "}
                — founder, publisher, and editorial lead accountable for every hole-spacing chart,
                hinge overlay reference, and remodel calculator published on this domain.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a8a29e]">
                This publisher profile provides transparent attribution for kitchen and bath
                hardware shoppers while maintaining strict compliance with{" "}
                <strong className="text-[#d6d0c4]">Google AdSense</strong> policies, the{" "}
                <strong className="text-[#d6d0c4]">Amazon Associates Operating Agreement</strong>,
                and Google <strong className="text-[#d6d0c4]">E-E-A-T</strong> editorial
                guidelines.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="receipt-card rounded-sm p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#181614]/15 pb-3 font-mono text-[11px] uppercase tracking-widest text-[#57534e]">
                  <span>CabinetPullMatch Spec Sheet</span>
                  <span>Verified Publisher</span>
                </div>
                <div className="mt-4 space-y-2.5 font-mono text-xs text-[#181614]">
                  <div className="flex items-baseline">
                    <span className="text-[#57534e]">OWNER</span>
                    <span className="receipt-leader" />
                    <span className="font-bold text-right">CARLOS EDEN LINGAN BORJA</span>
                  </div>
                  <div className="flex items-baseline">
                    <span className="text-[#57534e]">KNOWN AS</span>
                    <span className="receipt-leader" />
                    <span className="font-semibold">Charlie Lingan</span>
                  </div>
                  <div className="flex items-baseline">
                    <span className="text-[#57534e]">DOMAIN</span>
                    <span className="receipt-leader" />
                    <span className="font-semibold">cabinetpullmatch.com</span>
                  </div>
                  <div className="flex items-baseline">
                    <span className="text-[#57534e]">CAPACITY</span>
                    <span className="receipt-leader" />
                    <span className="font-semibold">Founder &amp; Editorial Director</span>
                  </div>
                  <div className="flex items-baseline">
                    <span className="text-[#57534e]">CONTACT</span>
                    <span className="receipt-leader" />
                    <span className="font-semibold text-[#9e7332]">info@charlielingan.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Variant 2: Asymmetric 2-Column Editorial & Credentials Section */}
      <section className="wrap py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Main Column */}
          <div className="space-y-8 lg:col-span-7">
            <article className="card p-7 sm:p-8">
              <span className="eyebrow">01 · Hardware Compatibility Purpose</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#181614]">
                Why CabinetPullMatch.com Solves Center-to-Center Pull, Hinge &amp; Slide Fit
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#292524]">
                <p>
                  Refreshing kitchen cabinets, bathroom vanities, or built-in closets looks simple
                  until the hardware box arrives and the screw posts miss existing bores by a few
                  millimeters. Older 3-1/2&Prime; drill patterns reject standard 96mm pulls unless
                  paired with a backplate or adjustable posts, factory 1&Prime; #8-32 screws come up
                  short on thick two-piece drawer fronts, and mismatched concealed hinge overlays
                  leave cabinet doors rubbing or misaligned.
                </p>
                <p>
                  <strong>{SITE_DOMAIN}</strong> was built to prevent those expensive ordering
                  errors before anyone picks up a drill. Our hole-center compatibility matcher,
                  screw-length charts, 35mm hinge overlay tables, drawer-slide clearance guides, and
                  whole-kitchen hardware budget calculators help US homeowners, remodelers, and
                  finish carpenters pick verified parts on the first order—saving hours of returns,
                  wood filler repairs, and wasted renovation budget.
                </p>
              </div>
            </article>

            <article className="card p-7 sm:p-8">
              <span className="eyebrow">02 · Governance &amp; Founder Reference</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#181614]">
                Editorial Accountability &amp; Publisher Reference for CabinetPullMatch.com
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#292524]">
                <p>
                  Every tolerance check, finish comparison, and kitchen piece-count worksheet on{" "}
                  <strong>{SITE_DOMAIN}</strong> is published under the direct editorial oversight
                  of <strong>CARLOS EDEN LINGAN BORJA</strong>. Our review process stays aligned
                  with Google AdSense transparency standards, the Amazon Associates Operating
                  Agreement, and Google&apos;s E-E-A-T guidelines—grounding recommendations in
                  manufacturer spec sheets rather than promotional claims.
                </p>
                <p>
                  Homeowners, trade contractors, and commercial partners who want to explore
                  Charlie Lingan&apos;s broader network of specification tools, independent
                  publishing work, and founder profile can visit{" "}
                  <a
                    href="https://charlielingan.com"
                    target="_blank"
                    rel="noopener"
                    className="font-semibold text-[#9e7332] underline decoration-[#c89b54] underline-offset-4 transition-colors hover:text-[#181614]"
                  >
                    charlielingan.com
                  </a>{" "}
                  for his official hub and complete background.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 pt-2">
                <Link href="/about/" className="btn btn-ghost text-xs">
                  Editorial Methodology
                </Link>
                <Link href="/affiliate-disclosure/" className="btn btn-ghost text-xs">
                  Affiliate Disclosure
                </Link>
                <Link href="/matcher/" className="btn btn-brass text-xs">
                  Open Hole-Center Matcher
                </Link>
              </div>
            </article>
          </div>

          {/* Right Sidebar Column: Business Trajectory + Direct Contact */}
          <aside className="space-y-8 lg:col-span-5">
            {/* Business Trajectory Credential Card (STRICTLY ZERO external links to brands) */}
            <div className="rounded-2xl border border-[#c89b54]/40 bg-[#f5f1e6] p-7">
              <span className="eyebrow">03 · Entrepreneurial Track Record</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#181614]">
                Entrepreneurial Ventures Behind CabinetPullMatch.com: You Minox, Venzzio &amp;
                Proflimsa
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#44403c]">
                The specification rigor behind <strong>{SITE_NAME}</strong> reflects{" "}
                <strong>Charlie Lingan</strong>&apos;s trajectory as a digital entrepreneur who has
                built and operated real commercial brands spanning online tools, consumer retail
                strategy, and service operations:
              </p>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-[#e5e0d8] bg-white p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9e7332]">
                    Digital Publishing &amp; Utilities
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#181614]">You Minox</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534e]">
                    Digital venture platform building interactive sizing tools, cost calculators,
                    and specification-first buyer resources like {SITE_DOMAIN}.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5e0d8] bg-white p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9e7332]">
                    Consumer Brand Strategy
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#181614]">Venzzio</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534e]">
                    Brand-building and merchandising experience informing how we assess finish
                    consistency, hardware metallurgy, and whole-room value.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5e0d8] bg-white p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9e7332]">
                    Field Service Operations
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#181614]">Proflimsa</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534e]">
                    Established commercial operations venture reinforcing practical attention to
                    durable materials, installation time, and long-term maintenance costs.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Official Contact Card */}
            <div className="rounded-2xl border border-white/10 bg-[#13110e] p-7 text-[#f5f1e6]">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#e5c68f]">
                04 · Official Publisher Desk
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#f5f1e6]">
                Contact the CabinetPullMatch.com Owner for Hardware Spec &amp; Sizing Updates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#d6d0c4]">
                Found a manufacturer revision on a pull center-to-center spec, want to flag an
                uncommon vintage cabinet drill pattern, or have an editorial or commercial inquiry
                regarding {SITE_DOMAIN}? Write directly to our official inbox:
              </p>
              <div className="mt-5 rounded-xl border border-[#c89b54]/30 bg-[#1b1713] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#a8a29e]">
                  Direct Owner Email
                </div>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 inline-block font-mono text-base font-bold text-[#e5c68f] underline underline-offset-4 transition-colors hover:text-[#f5f1e6]"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
