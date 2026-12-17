import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, detailing data collection, cookies, Google AdSense, Amazon Associates links, and AI chat handling.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-[#292524]">
        <span className="eyebrow">Legal · Last Updated December 17, 2026</span>
        <h1 className="font-display text-3xl font-extrabold text-[#181614]">Privacy Policy</h1>
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
          (contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and protects information when you visit our website.
        </p>
        <h2 className="font-display text-xl font-bold text-[#181614]">1. Information We Collect</h2>
        <p>
          We do not require account registration to browse {SITE_DOMAIN} or use our interactive
          Hole-Center Matcher and Kitchen Budget Calculator. If you voluntarily use our online
          Hardware Fit Advisor chat widget, your submitted messages, an anonymous browser visitor
          identifier (stored in localStorage), and the page URL are stored securely in our database
          solely to generate responses and improve troubleshooting accuracy.
        </p>
        <h2 className="font-display text-xl font-bold text-[#181614]">
          2. Cookies, Advertising &amp; Affiliate Links
        </h2>
        <p>
          {SITE_DOMAIN} displays advertising served by Google AdSense and contains affiliate links
          to Amazon.com and Amazon.es. Third-party vendors, including Google, use cookies to serve
          ads based on your prior visits to this and other websites. You may opt out of personalized
          advertising by visiting Google Ads Settings. When you click an Amazon link, Amazon sets its
          own session cookies to attribute qualifying purchases according to Amazon&apos;s Privacy
          Notice.
        </p>
        <h2 className="font-display text-xl font-bold text-[#181614]">
          3. Your Rights &amp; Data Requests
        </h2>
        <p>
          You may request access to, correction of, or deletion of any inquiry or chat transcript
          associated with your visit by emailing{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <div className="pt-4">
          <AmazonProductCard product={CABINET_HARDWARE_CATALOG.KREG_KHI_PULL_PRO} compact />
        </div>
      </div>
    </div>
  );
}
