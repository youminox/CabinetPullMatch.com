import type { Metadata } from "next";
import HardwareMatcher from "@/components/HardwareMatcher";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cabinet Pull & Knob Hole-Center Compatibility Matcher",
  description:
    "Match replacement cabinet pulls and knobs by exact center-to-center hole spacing (64mm–305mm and vintage 3-1/2\"/4-1/2\"), 1/3 drawer proportion, and #8-32 screw length.",
  alternates: { canonical: `${SITE_URL}/matcher/` },
  robots: { index: true, follow: true },
};

export default function MatcherPage() {
  return (
    <div className="pt-4">
      <div className="wrap pt-6">
        <h1 className="font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
          Interactive Hole-Center Compatibility Matcher
        </h1>
      </div>
      <HardwareMatcher />
    </div>
  );
}
