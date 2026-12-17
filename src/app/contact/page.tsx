import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Legal Notice",
  description: `Contact details and legal ownership notice for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-[#292524]">
        <span className="eyebrow">Legal Notice &amp; Inquiries</span>
        <h1 className="font-display text-3xl font-extrabold text-[#181614]">
          Contact &amp; Legal Notice
        </h1>
        <p>
          Have a question about an unusual cabinet pull hole spacing, a manufacturer spec correction,
          or a legal inquiry regarding <strong>{SITE_DOMAIN}</strong>? Reach us directly using the
          owner details below.
        </p>
        <div className="rounded-2xl border border-[#e5e0d8] bg-white p-6 font-mono text-xs space-y-2.5">
          <div>
            <span className="text-[#78716c]">WEBSITE: </span>
            <span className="font-bold text-[#181614]">{SITE_DOMAIN}</span>
          </div>
          <div>
            <span className="text-[#78716c]">OWNER / OPERATOR: </span>
            <span className="font-bold text-[#181614]">{LEGAL_OWNER.name}</span>
          </div>
          <div>
            <span className="text-[#78716c]">DOMICILE: </span>
            <span className="font-bold text-[#181614]">{LEGAL_OWNER.location}</span>
          </div>
          <div>
            <span className="text-[#78716c]">EMAIL: </span>
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#9e7332] underline">
              {LEGAL_OWNER.email}
            </a>
          </div>
        </div>
        <div className="pt-4">
          <AmazonProductCard product={CABINET_HARDWARE_CATALOG.FRANKLIN_BRASS_ADJUSTA} compact />
        </div>
      </div>
    </div>
  );
}
