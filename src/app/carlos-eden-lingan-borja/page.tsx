import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Website Owner`,
  description: `Official ownership disclosure, editorial accountability, business credentials, and direct contact for CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner of ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  robots: { index: true, follow: true },
  openGraph: {
    title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet the founder, legal owner, and editorial director behind ${SITE_DOMAIN}'s cabinet pull hole-center matcher and kitchen hardware budget tools.`,
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    siteName: SITE_NAME,
    type: "profile",
  },
};

const ownerJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `Carlos Eden Lingan Borja — Owner of ${SITE_DOMAIN}`,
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
      "Digital entrepreneur and publisher of CabinetPullMatch.com, focused on cabinet hardware hole-center compatibility, screw sizing, and remodel budget tools.",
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
                Official Ownership &amp; E-E-A-T Disclosure
              </span>
              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#f5f1e6] sm:text-5xl">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#d6d0c4] sm:text-lg">
                Better known as <strong className="text-[#f5f1e6]">Charlie Lingan</strong> — founder,
                legal owner, and editorial director responsible for{" "}
                <strong className="text-[#e5c68f]">cabinetpullmatch.com</strong>.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a8a29e]">
                Published in full transparency to establish clear ownership and editorial
                accountability in compliance with <strong className="text-[#d6d0c4]">Google AdSense</strong>,
                the <strong className="text-[#d6d0c4]">Amazon Associates Operating Agreement</strong>,
                and Google <strong className="text-[#d6d0c4]">E-E-A-T</strong> quality standards.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="receipt-card rounded-sm p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#181614]/15 pb-3 font-mono text-[11px] uppercase tracking-widest text-[#57534e]">
                  <span>Publisher Spec Sheet</span>
                  <span>Verified Record</span>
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
                    <span className="text-[#57534e]">PROPERTY</span>
                    <span className="receipt-leader" />
                    <span className="font-semibold">cabinetpullmatch.com</span>
                  </div>
                  <div className="flex items-baseline">
                    <span className="text-[#57534e]">ROLE</span>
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
              <span className="eyebrow">01 · Purpose &amp; Practical Focus</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#181614]">
                Why CabinetPullMatch.com Exists
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#292524]">
                <p>
                  Swapping kitchen, bathroom, or closet cabinetry hardware looks straightforward on
                  paper, yet one missed millimeter ruins an entire weekend remodel. A vintage 3-1/2&Prime;
                  drill pattern will not accept a modern 96mm bar pull without a backplate or adjustable
                  posts, stock 1&Prime; #8-32 machine screws fall short on layered drawer faces, and
                  picking the wrong concealed hinge overlay leaves doors colliding or gaping.
                </p>
                <p>
                  <strong>CabinetPullMatch.com</strong> was created to eliminate those costly guesswork
                  mistakes. Through exact center-to-center hole-spacing matchers, screw-length tables,
                  drawer-slide clearance checks, and whole-kitchen budget calculators, we help US
                  homeowners, landlords, and finish carpenters compare real hardware specs honestly—saving
                  hours of returns, wasted drilling templates, and unnecessary remodel spend.
                </p>
              </div>
            </article>

            <article className="card p-7 sm:p-8">
              <span className="eyebrow">02 · Editorial Accountability &amp; Disclosures</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#181614]">
                Independent Standards Behind Every Guide
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#292524]">
                <p>
                  Every sizing reference, compatibility tool, and brand comparison published on{" "}
                  <strong>cabinetpullmatch.com</strong> is overseen directly by{" "}
                  <strong>CARLOS EDEN LINGAN BORJA</strong>. Our publishing policies align strictly
                  with Google AdSense program standards, the Amazon Associates Operating Agreement, and
                  Google&apos;s E-E-A-T framework—prioritizing verifiable manufacturer tolerances over
                  hype and disclosing affiliate relationships openly across the site.
                </p>
                <p>
                  Readers interested in exploring Charlie Lingan&apos;s broader publishing portfolio,
                  digital ventures, and personal background can visit{" "}
                  <a
                    href="https://charlielingan.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#9e7332] underline decoration-[#c89b54] underline-offset-4 transition-colors hover:text-[#181614]"
                  >
                    charlielingan.com
                  </a>{" "}
                  for his official personal website and complete professional overview.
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
            {/* Business Trajectory Credential Card (ZERO links to brands) */}
            <div className="rounded-2xl border border-[#c89b54]/40 bg-[#f5f1e6] p-7">
              <span className="eyebrow">03 · Business Trajectory</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#181614]">
                Entrepreneurial Credentials
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#44403c]">
                As a digital entrepreneur and builder of established brands,{" "}
                <strong>Charlie Lingan</strong> (CARLOS EDEN LINGAN BORJA) brings real-world
                product, operations, and digital publishing discipline gained across multiple
                commercial ventures:
              </p>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-[#e5e0d8] bg-white p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9e7332]">
                    Digital Products &amp; Systems
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#181614]">You Minox</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534e]">
                    Venture studio focused on specialized web utilities, SaaS tools, and data-backed
                    editorial platforms.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5e0d8] bg-white p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9e7332]">
                    Brand Development
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#181614]">Venzzio</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534e]">
                    Commercial brand initiative rooted in customer experience, product presentation,
                    and sustainable market positioning.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e5e0d8] bg-white p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9e7332]">
                    Commercial Operations
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#181614]">Proflimsa</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534e]">
                    Established business trajectory in professional solutions, operational standards,
                    and long-term client service.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Official Contact Card */}
            <div className="rounded-2xl border border-white/10 bg-[#13110e] p-7 text-[#f5f1e6]">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#e5c68f]">
                04 · Direct Official Contact
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#f5f1e6]">
                Write Directly to the Owner
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#d6d0c4]">
                Spotted a hardware spec discrepancy, have a question about vintage center-to-center
                pull sizing, or want to discuss a commercial or editorial matter regarding{" "}
                {SITE_DOMAIN}? Send an email directly:
              </p>
              <div className="mt-5 rounded-xl border border-[#c89b54]/30 bg-[#1b1713] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#a8a29e]">
                  Official Email Address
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
