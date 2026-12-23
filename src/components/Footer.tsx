import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#13110e] text-[#d6d0c4]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-xl font-extrabold text-[#f5f1e6]">
              {SITE_NAME}
              <span className="text-[#c89b54]">.com</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#a8a29e]">
              Independent US reference for matching cabinet pull center-to-center hole spacing,
              concealed hinge overlays, drawer slide clearances, precision drilling jigs, and
              whole-kitchen hardware renovation budgets.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#8f8a81]">
              As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e5c68f]">
              Hardware Hubs
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="transition-colors hover:text-[#f5f1e6]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e5c68f]">
              Interactive Tools
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/matcher/" className="transition-colors hover:text-[#f5f1e6]">
                  Hole-Center Compatibility Matcher
                </Link>
              </li>
              <li>
                <Link href="/budget-calculator/" className="transition-colors hover:text-[#f5f1e6]">
                  Whole-Kitchen Budget Calculator
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="transition-colors hover:text-[#f5f1e6]">
                  All Published Guides &amp; Reviews
                </Link>
              </li>
              <li>
                <Link href="/about/" className="transition-colors hover:text-[#f5f1e6]">
                  How We Research &amp; Evaluate Hardware
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e5c68f]">
              Legal &amp; Trust
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/privacy-policy/" className="transition-colors hover:text-[#f5f1e6]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="transition-colors hover:text-[#f5f1e6]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="transition-colors hover:text-[#f5f1e6]">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="transition-colors hover:text-[#f5f1e6]">
                  Contact &amp; Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="transition-colors hover:text-[#f5f1e6]">
                  Website Owner
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-[#d6d0c4]">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-[#e5c68f] underline underline-offset-2 transition-colors hover:text-[#f5f1e6]"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              . ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#a8a29e] underline hover:text-[#e5c68f]">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-[#8f8a81]">
          <span>© 2026 {SITE_DOMAIN}. All rights reserved.</span>
          <span>Amazon US: charlielingan-20 · Amazon ES: charlielingan-21</span>
        </div>
      </div>
    </footer>
  );
}
