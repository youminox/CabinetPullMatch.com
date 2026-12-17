import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing access to ${SITE_DOMAIN}, interactive calculators, hardware fit guides, and external Amazon affiliate links.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
  robots: { index: true, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-[#292524]">
        <span className="eyebrow">Legal · Last Updated December 17, 2026</span>
        <h1 className="font-display text-3xl font-extrabold text-[#181614]">Terms of Service</h1>
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}, email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>
        <h2 className="font-display text-xl font-bold text-[#181614]">
          1. Informational Purpose &amp; Measurements
        </h2>
        <p>
          All hole-center conversions, screw-length formulas, hinge overlay tables, drawer slide
          clearance calculations, and renovation budget estimates on {SITE_DOMAIN} are provided for
          informational and planning purposes only. Always verify physical measurements on your exact
          cabinetry using a tape measure or caliper before drilling, cutting, or ordering hardware.
        </p>
        <h2 className="font-display text-xl font-bold text-[#181614]">
          2. Third-Party Retailers &amp; Pricing
        </h2>
        <p>
          {SITE_DOMAIN} is not a retailer and does not sell, ship, or warranty physical products.
          Product prices, pack sizes, finishes, and availability shown on Amazon.com or Amazon.es are
          subject to change without notice. Any purchase contract is strictly between you and the
          third-party merchant.
        </p>
        <h2 className="font-display text-xl font-bold text-[#181614]">
          3. Intellectual Property &amp; Limitation of Liability
        </h2>
        <p>
          All original text, charts, interactive calculators, and design elements are the property
          of {LEGAL_OWNER.name}. Brand names (such as Amerock, Blum, Accuride, Franklin Brass, Kreg,
          and Amazon) belong to their respective owners and are used strictly for identification and
          compatibility reference. {LEGAL_OWNER.name} is not liable for installation errors,
          cabinetry damage, or incidental costs resulting from reliance on this content.
        </p>
        <div className="pt-4">
          <AmazonProductCard product={CABINET_HARDWARE_CATALOG.RAVINTE_30PACK_5IN} compact />
        </div>
      </div>
    </div>
  );
}
