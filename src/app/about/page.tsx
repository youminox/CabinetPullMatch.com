import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `About Us & Editorial Methodology — ${SITE_NAME}`,
  description: `How ${SITE_DOMAIN} verifies cabinet pull hole-center specs, machine screw math, concealed hinge overlays, drawer slide clearances, and real Amazon hardware brands.`,
  alternates: { canonical: `${SITE_URL}/about/` },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <span className="eyebrow">E-E-A-T · About &amp; Methodology</span>
        <h1 className="font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
          About {SITE_DOMAIN}
        </h1>
        <p className="text-sm leading-relaxed text-[#292524]">
          {SITE_DOMAIN} is an independent technical reference and shopping guide built for US
          homeowners, DIY remodelers, landlords, and finish carpenters replacing kitchen, bathroom,
          closet, and furniture hardware. Replacing 35 pulls or 24 concealed hinges sounds simple—until
          a 3-3/4&Prime; (96mm) pull refuses to drop into a 4&Prime; (101.6mm) hole, or a stock
          1&Prime; screw comes up half an inch short on a double-front drawer.
        </p>

        <h2 className="font-display text-2xl font-bold text-[#181614]">
          How We Research &amp; Evaluate Products
        </h2>
        <ul className="space-y-2.5 rounded-2xl border border-[#e5e0d8] bg-white p-5 text-sm text-[#292524]">
          <li>
            <strong>1. Zero Generic Placeholders:</strong> Every buying comparison evaluates real,
            identifiable manufacturers and model series sold on Amazon (such as Amerock, Franklin
            Brass, Hickory Hardware, Ravinte, Asidrama, Goldenwarm, Cosmas, Top Knobs, Blum, Salice,
            Grass, Accuride, Knape &amp; Vogt, Kreg, True Position Tools, and Milescraft).
          </li>
          <li>
            <strong>2. Verified Engineering Tolerances:</strong> We cross-check center-to-center
            (CC) hole spacing in both inches and millimeters, projection depth, base metallurgy
            (solid brass vs. die-cast zinc/Zamak vs. hollow 201/304 stainless steel), screw thread
            pitch (#8-32 UNC vs. M4 × 0.7), 35mm hinge cup bore depth, and dynamic drawer slide load
            ratings directly against manufacturer specification sheets.
          </li>
          <li>
            <strong>3. Real-World Finish &amp; Pack Consistency:</strong> For whole-kitchen
            renovations, we evaluate single-dye-lot multi-pack availability, finish matching against
            common US faucet tones (such as Delta Champagne Bronze), and long-term coating wear in
            humid bathrooms and kitchens.
          </li>
          <li>
            <strong>4. Editorial Independence:</strong> Our comparisons are reader-supported via
            Amazon Associates affiliate links. We do not accept paid placements or publish fabricated
            star ratings.
          </li>
        </ul>

        <h2 className="font-display text-2xl font-bold text-[#181614]">Ownership &amp; Contact</h2>
        <p className="text-sm leading-relaxed text-[#292524]">
          {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. For technical corrections, spec-sheet updates, or
          editorial inquiries, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          or visit our{" "}
          <Link href="/contact/" className="font-semibold underline">
            Contact &amp; Legal Notice
          </Link>{" "}
          page.
        </p>

        <div className="pt-4">
          <AmazonProductCard product={CABINET_HARDWARE_CATALOG.TRUE_POSITION_TP1934} compact />
        </div>
      </div>
    </div>
  );
}
