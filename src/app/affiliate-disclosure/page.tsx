import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `FTC and Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
  robots: { index: true, follow: true },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-[#292524]">
        <span className="eyebrow">Transparency · FTC &amp; Amazon Associates</span>
        <h1 className="font-display text-3xl font-extrabold text-[#181614]">
          Amazon Affiliate Disclosure
        </h1>
        <div className="rounded-2xl border-l-4 border-[#c89b54] bg-[#f5f1e6] p-5 font-medium text-[#181614]">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </div>
        <p>
          <strong>{SITE_DOMAIN}</strong>, operated by <strong>{LEGAL_OWNER.name}</strong> (domiciled
          in <strong>{LEGAL_OWNER.location}</strong>, email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), participates in the Amazon Services LLC Associates Program (and Amazon.es Associates
          Program for visitors in Spain and Europe), an affiliate advertising program designed to
          provide a means for sites to earn advertising fees by advertising and linking to
          Amazon.com and Amazon.es.
        </p>
        <p>
          When you click a product recommendation link on this site (marked with{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code>) and complete a qualifying purchase on
          Amazon, we may receive a small referral commission at <strong>no additional cost to you</strong>.
          This commission supports ongoing research, calculator maintenance, and editorial hosting
          without influencing our engineering verdicts or brand rankings.
        </p>
        <div className="pt-4">
          <AmazonProductCard product={CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN} compact />
        </div>
      </div>
    </div>
  );
}
