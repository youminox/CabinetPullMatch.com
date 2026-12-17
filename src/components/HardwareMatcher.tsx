"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { CABINET_HARDWARE_CATALOG } from "@/lib/amazon";

interface CcOption {
  id: string;
  label: string;
  mm: number | null;
  status: "standard" | "vintage" | "trap" | "knob" | "new";
  exactNote: string;
}

const CC_OPTIONS: CcOption[] = [
  { id: "knob", label: "Single Hole (Knob)", mm: 0, status: "knob", exactNote: "Standard 3/16\" (4.8–5mm) single bore. Fits 1-1/8\" to 1-1/2\" round, square, crystal, or T-bar knobs." },
  { id: "64", label: '2-1/2" (64 mm)', mm: 64, status: "standard", exactNote: "Exact match: 64mm = 2.52\". Common on narrow spice pull-outs, small bathroom vanities, and jewelry drawers." },
  { id: "76", label: '3" (76 mm)', mm: 76, status: "standard", exactNote: "Exact match: 3\" = 76.2mm. The #1 legacy US builder-grade spacing—0.2mm difference drops straight into 76mm pulls." },
  { id: "89", label: '3-1/2" (89 mm Vintage)', mm: 89, status: "vintage", exactNote: "Discontinued mid-century US spacing (1950s–1980s). Avoid drilling crooked twin holes—use Franklin Brass Adjusta-Pull or a 3\"/3-3/4\" backplate." },
  { id: "96", label: '3-3/4" (96 mm)', mm: 96, status: "trap", exactNote: "CRITICAL CHECK: 96mm = 3.78\" (3-3/4\"). It will NOT fit 4\" (101.6mm) holes—measure carefully from screw center to screw center!" },
  { id: "102", label: '4" (102 mm)', mm: 102, status: "trap", exactNote: "CRITICAL CHECK: 4\" = 101.6mm. Do NOT order 3-3/4\" (96mm) pulls (they are 5.6mm too short). Look specifically for true 4\" (102mm) pulls or adjustable posts." },
  { id: "114", label: '4-1/2" (114 mm Vintage)', mm: 114, status: "vintage", exactNote: "Rare vintage spacing found on older oak & dresser drawers. Best solved with a 5\" pull + oversize backplate or plugging with two-part wood filler." },
  { id: "128", label: '5" (128 mm)', mm: 128, status: "standard", exactNote: "Exact match: 128mm = 5.04\" (5-1/16\"). Modern US kitchen standard—ideal for 15\"–24\" drawers and upper/lower Shaker doors." },
  { id: "160", label: '6-5/16" (160 mm)', mm: 160, status: "standard", exactNote: "Exact match: 160mm = 6.30\". Balanced transitional upgrade for 18\"–27\" drawers and tall 36\"–42\" wall cabinets." },
  { id: "192", label: '7-9/16" (192 mm)', mm: 192, status: "standard", exactNote: "Exact match: 192mm = 7.56\". Engineered for wide 24\"–30\" pot & pan drawers using a single centered pull." },
  { id: "224", label: '8-13/16" (224 mm)', mm: 224, status: "standard", exactNote: "Exact match: 224mm = 8.82\". Modern oversized bar pull for 27\"–36\" deep drawers and tall pantry doors." },
  { id: "256", label: '10-1/16" (256 mm)', mm: 256, status: "standard", exactNote: "Exact match: 256mm = 10.08\". Architectural single pull span for 30\"–36\" wide island drawers." },
  { id: "305", label: '12"–18" Appliance Pull', mm: 305, status: "standard", exactNote: "Heavy-duty integrated pull (12\" = 305mm to 18\" = 457mm) using thick 1/4-20 or M6 through-bolts for panel-ready refrigerators and dishwashers." },
  { id: "new", label: "New Un-Drilled Cabinets", mm: null, status: "new", exactNote: "Zero existing holes! Follow the 1/3 drawer width recommendation below and bore with a hardened-bushing drilling jig (Kreg or True Position)." },
];

const CABINET_TYPES = [
  { id: "door", label: "Upper / Lower Cabinet Door", rule: 'Use 1-1/4" knob or 3-3/4"–5" vertical pull', idealMm: [0, 96, 128] },
  { id: "narrow", label: 'Narrow Drawer (12"–16")', rule: '1/3 Rule → 3" (76mm) or 3-3/4" (96mm) pull', idealMm: [76, 96] },
  { id: "standard", label: 'Standard Drawer (18"–24")', rule: '1/3 Rule → 5" (128mm) or 6-5/16" (160mm) pull', idealMm: [128, 160] },
  { id: "wide", label: 'Wide Pot Drawer (27"–36")', rule: 'Either ONE 8-13/16"–10" pull OR TWO 5"–6-5/16" pulls', idealMm: [224, 256] },
  { id: "xwide", label: 'Extra-Wide Drawer (36"–42")', rule: 'TWO 5"–6-5/16" pulls (centered on left/right thirds) or ONE 12" pull', idealMm: [256, 305] },
  { id: "appliance", label: "Panel-Ready Fridge / Dishwasher", rule: 'Heavy 12"–18" appliance pull rated for gasket suction', idealMm: [305] },
  { id: "vanity", label: "Bathroom Vanity", rule: 'Moisture-resistant 304 stainless or solid brass/zinc (3"–5" or 1-1/4" knob)', idealMm: [0, 76, 96, 128] },
  { id: "closet", label: "Closet / Wardrobe / Bifold", rule: '1-1/4"–1-1/2" knob on lead panel or 5"–6-5/16" vertical pull', idealMm: [0, 128, 160] },
];

const THICKNESS_OPTIONS = [
  { id: "0.625", label: '5/8" (16mm) IKEA / Euro', screwUs: '1" #8-32 (or 25mm M4)', note: "IKEA SEKTION & PAX hardware uses metric M4 × 0.7 threads—never force imperial #8-32 screws into M4 posts." },
  { id: "0.75", label: '3/4" (19mm) Standard US Door', screwUs: '1" (25mm) #8-32 machine screw', note: "Standard 3/4\" rail + 1/4\" thread engagement inside the pull post = 1\" screw included in virtually every pack." },
  { id: "1.25", label: '1-1/4" (Drawer Box + 1/2" Front)', screwUs: '1-1/2" (38mm) #8-32 machine screw', note: "Stock 1\" screws will be too short. Confirm your pack includes 1-1/2\" or 1-3/4\" breakaway screws." },
  { id: "1.5", label: '1-1/2" (3/4" Box + 3/4" False Front)', screwUs: '1-3/4" (45mm) #8-32 truss-head screw', note: "Add wide truss-head washers if the inner drawer box bore is slightly oversized." },
];

const FINISH_OPTIONS = [
  "Champagne Bronze / Brushed Gold",
  "Matte Black",
  "Satin Nickel / Brushed Stainless",
  "Oil-Rubbed Bronze",
  "Antique / Unlacquered Brass",
  "Polished Chrome / Nickel",
];

const STYLE_OPTIONS = [
  "Modern Shaker",
  "Modern Farmhouse",
  "Transitional",
  "Mid-Century Modern",
  "Traditional / Classic",
  "Industrial Knurled",
];

export default function HardwareMatcher() {
  const [ccId, setCcId] = useState("128");
  const [cabId, setCabId] = useState("standard");
  const [thickId, setThickId] = useState("0.75");
  const [finish, setFinish] = useState(FINISH_OPTIONS[0]);
  const [style, setStyle] = useState(STYLE_OPTIONS[0]);

  const result = useMemo(() => {
    const cc = CC_OPTIONS.find((o) => o.id === ccId) || CC_OPTIONS[7];
    const cab = CABINET_TYPES.find((c) => c.id === cabId) || CABINET_TYPES[2];
    const thick = THICKNESS_OPTIONS.find((t) => t.id === thickId) || THICKNESS_OPTIONS[1];

    let recommendedRecs = [
      CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN,
      CABINET_HARDWARE_CATALOG.RAVINTE_30PACK_5IN,
      CABINET_HARDWARE_CATALOG.ASIDRAMA_SOLID_ZINC,
    ];

    if (cc.status === "vintage") {
      recommendedRecs = [
        CABINET_HARDWARE_CATALOG.FRANKLIN_BRASS_ADJUSTA,
        CABINET_HARDWARE_CATALOG.COSMAS_BACKPLATE_SET,
        CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN,
      ];
    } else if (cc.status === "knob") {
      recommendedRecs = [
        CABINET_HARDWARE_CATALOG.GOLDENWARM_BRASS_KNOBS,
        CABINET_HARDWARE_CATALOG.HICKORY_SKYLARK_BOLDEN,
        CABINET_HARDWARE_CATALOG.COSMAS_BACKPLATE_SET,
      ];
    } else if (cc.status === "new") {
      recommendedRecs = [
        CABINET_HARDWARE_CATALOG.KREG_KHI_PULL_PRO,
        CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN,
        CABINET_HARDWARE_CATALOG.RAVINTE_30PACK_5IN,
      ];
    } else if (cc.id === "305" || cab.id === "appliance") {
      recommendedRecs = [
        CABINET_HARDWARE_CATALOG.HICKORY_SKYLARK_BOLDEN,
        CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN,
        CABINET_HARDWARE_CATALOG.ASIDRAMA_SOLID_ZINC,
      ];
    }

    const shortFinish = finish.split("/")[0].trim();
    const customQueryUS =
      cc.status === "knob"
        ? `1-1/4 inch cabinet knobs ${shortFinish} ${style} solid`
        : cc.status === "vintage"
        ? `adjustable hole center cabinet pull ${shortFinish} cover ${cc.label.split(" ")[0]} holes`
        : `${cc.label.split(" ")[0]} ${cc.mm ? `${cc.mm}mm` : "5 inch"} cabinet pulls ${shortFinish} ${style}`;
    const customQueryES =
      cc.status === "knob"
        ? `pomos mueble cocina ${shortFinish} 32mm`
        : `tiradores mueble cocina ${cc.mm || 128}mm ${shortFinish}`;

    return { cc, cab, thick, recommendedRecs, customQueryUS, customQueryES, shortFinish };
  }, [ccId, cabId, thickId, finish, style]);

  return (
    <section id="matcher" className="wrap py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Interactive Tool 01 · Zero-Guesswork Fit</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
            Cabinet Pull &amp; Knob Compatibility Matcher
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#57534e]">
            Enter your existing hole-to-hole spacing, cabinet width, and wood thickness to verify
            metric/imperial compatibility, 1/3 proportion sizing, exact machine screw length, and
            real Amazon US brands.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Controls */}
        <div className="rounded-3xl border border-[#e5e0d8] bg-white p-6 shadow-sm sm:p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57534e]">
                1. Existing Hole-to-Hole Distance (Center-to-Center)
              </span>
              <select
                value={ccId}
                onChange={(e) => setCcId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3.5 py-3 text-sm font-semibold text-[#181614] focus:border-[#c89b54] focus:outline-none"
              >
                {CC_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57534e]">
                2. Cabinet / Drawer Type
              </span>
              <select
                value={cabId}
                onChange={(e) => setCabId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-sm font-medium text-[#181614] focus:border-[#c89b54] focus:outline-none"
              >
                {CABINET_TYPES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57534e]">
                3. Door / Drawer Front Thickness
              </span>
              <select
                value={thickId}
                onChange={(e) => setThickId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-sm font-medium text-[#181614] focus:border-[#c89b54] focus:outline-none"
              >
                {THICKNESS_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57534e]">
                4. Target Metal Finish
              </span>
              <select
                value={finish}
                onChange={(e) => setFinish(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-sm font-medium text-[#181614] focus:border-[#c89b54] focus:outline-none"
              >
                {FINISH_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57534e]">
                5. Decorative Style
              </span>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-sm font-medium text-[#181614] focus:border-[#c89b54] focus:outline-none"
              >
                {STYLE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Engineering Verdict Box */}
          <div
            className={`mt-6 rounded-2xl border p-4 text-xs leading-relaxed ${
              result.cc.status === "trap" || result.cc.status === "vintage"
                ? "border-amber-400/70 bg-amber-50 text-amber-950"
                : "border-emerald-300/80 bg-emerald-50 text-emerald-950"
            }`}
          >
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider">
              {result.cc.status === "trap"
                ? "⚠ Metric / Imperial Mismatch Warning"
                : result.cc.status === "vintage"
                ? "⚠ Non-Standard Vintage Spacing"
                : "✓ Verified Hole-Center Match"}
            </div>
            <p className="mt-1 font-medium">{result.cc.exactNote}</p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-3.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                1/3 Proportion Rule
              </div>
              <div className="mt-1 text-xs font-bold text-[#181614]">{result.cab.rule}</div>
            </div>
            <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-3.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                Exact Machine Screw
              </div>
              <div className="mt-1 text-xs font-bold text-[#181614]">{result.thick.screwUs}</div>
              <div className="mt-0.5 text-[11px] text-[#57534e]">{result.thick.note}</div>
            </div>
          </div>

          <div className="mt-5">
            <AmazonButton
              target={{ queryUS: result.customQueryUS, queryES: result.customQueryES }}
              label={`Shop Exact ${result.cc.label.split(" ")[0]} ${result.shortFinish} on Amazon`}
              className="btn btn-amazon w-full py-3 text-xs"
            />
          </div>
        </div>

        {/* Matched Real Amazon Brand/Model Cards */}
        <div className="flex flex-col gap-4 rounded-3xl border border-[#2a231b] bg-[#13110e] p-6 text-[#f2efe9] sm:p-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#c89b54]">
                Verified Amazon Brand Matches
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-[#f5f1e6]">
                Best Compatible Series for {style}
              </h3>
            </div>
            <span className="rounded-full border border-[#c89b54]/40 bg-[#1e1812] px-3 py-1 font-mono text-[10px] text-[#e5c68f]">
              {result.cc.mm ? `${result.cc.mm}mm` : result.cc.status.toUpperCase()}
            </span>
          </div>

          <div className="space-y-3">
            {result.recommendedRecs.map((rec) => (
              <div
                key={rec.id}
                className="rounded-2xl border border-white/10 bg-[#1b1713] p-4 transition-colors hover:border-[#c89b54]/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase text-[#e5c68f]">
                    {rec.brand} · {rec.model}
                  </span>
                  <span className="font-mono text-[10px] text-[#a8a29e]">{rec.estimatedPrice}</span>
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[#f5f1e6]">{rec.title}</div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#bdb6aa]">{rec.subtitle}</p>
                <div className="mt-3">
                  <AmazonButton
                    target={{
                      queryUS: `${rec.brand} ${rec.model} ${result.shortFinish} ${result.cc.mm ? `${result.cc.mm}mm` : ""}`.trim(),
                      queryES: rec.queryES,
                    }}
                    label={`Check ${rec.brand} in ${result.shortFinish}`}
                    className="btn btn-brass px-3.5 py-1.5 text-[11px]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
