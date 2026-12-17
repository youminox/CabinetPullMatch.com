"use client";

import { useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { STACK_UPDATE_EVENT } from "@/lib/chat-constants";

interface HardwareOrbitItem {
  id: string;
  indexLabel: string;
  pill: string;
  title: string;
  category: string;
  centerToCenter: string;
  metric: string;
  idealCabinet: string;
  fastener: string;
  topSeries: string;
  quote: string;
  unitPrice: number;
  budgetKey: "pulls" | "knobs" | "hinges" | "slides" | "jig" | "appliances";
  queryUS: string;
  queryES: string;
  guideSlug: string;
  /** Desktop spatial orbit percentages [left%, top%] */
  pos: [number, number];
  delayMs: number;
  finish: "brass" | "black" | "nickel" | "steel" | "bronze" | "blue";
  shape:
    | "cup"
    | "bar"
    | "euro"
    | "knob"
    | "appliance"
    | "backplate"
    | "adjusta"
    | "hinge38"
    | "hinge35"
    | "slide"
    | "jig"
    | "screw";
}

const ORBIT_ITEMS: HardwareOrbitItem[] = [
  {
    id: "cup-pull-3in",
    indexLabel: "01/12",
    pill: '3" (76mm) Cup Pull',
    title: "SHAKER CUP / BIN PULL",
    category: "Drawer Hardware",
    centerToCenter: '3" (76.2 mm)',
    metric: "76 mm standard",
    idealCabinet: '12"–20" Shaker drawers',
    fastener: "#8-32 × 1\" & 1-1/2\"",
    topSeries: "Amerock / Franklin Brass",
    quote: "Zero pocket snags. Anchors every farmhouse drawer cleanly.",
    unitPrice: 5.5,
    budgetKey: "pulls",
    queryUS: "3 inch 76mm cabinet cup bin pull aged brass shaker",
    queryES: "tirador concha 76mm mueble cajon laton envejecido",
    guideSlug: "pulls-and-hole-centers",
    pos: [9, 19],
    delayMs: 60,
    finish: "bronze",
    shape: "cup",
  },
  {
    id: "square-bar-5in",
    indexLabel: "02/12",
    pill: '5" (128mm) Square Bar',
    title: "ARCHITECTURAL SQUARE BAR",
    category: "Primary Pull",
    centerToCenter: '5-1/16" (128 mm)',
    metric: "128 mm exact",
    idealCabinet: '15"–24" standard drawers',
    fastener: "#8-32 × 1\" / 1-3/4\"",
    topSeries: "Amerock Stature / Asidrama",
    quote: "The modern US kitchen workhorse—fits the 1/3 rule effortlessly.",
    unitPrice: 4.9,
    budgetKey: "pulls",
    queryUS: "5 inch 128mm square bar cabinet pull champagne bronze matte black",
    queryES: "tirador barra cuadrada 128mm laton cepillado negro mate",
    guideSlug: "pulls-and-hole-centers",
    pos: [26, 15],
    delayMs: 120,
    finish: "brass",
    shape: "bar",
  },
  {
    id: "euro-bar-96mm",
    indexLabel: "03/12",
    pill: '3-3/4" (96mm) Euro Bar',
    title: "EURO STRAIGHT BAR PULL",
    category: "Cabinet & Vanity",
    centerToCenter: '3-3/4" (96 mm)',
    metric: "96 mm (NOT 4\")",
    idealCabinet: '12"–18" doors & vanities',
    fastener: "#8-32 UNC or M4",
    topSeries: "Ravinte / Cosmas 305",
    quote: "Never confuse 96mm with 4 inches—that 5.6mm gap breaks alignment.",
    unitPrice: 1.65,
    budgetKey: "pulls",
    queryUS: "Ravinte 3-3/4 inch 96mm cabinet pulls matte black 30 pack",
    queryES: "tirador barra 96mm acero negro mate pack cocina",
    guideSlug: "pulls-and-hole-centers",
    pos: [74, 15],
    delayMs: 180,
    finish: "black",
    shape: "euro",
  },
  {
    id: "brass-knob-125",
    indexLabel: "04/12",
    pill: '1-1/4" Brass Knob',
    title: "SOLID BRASS MUSHROOM KNOB",
    category: "Single-Hole Knob",
    centerToCenter: "Single Bore (3/16\")",
    metric: "32 mm diameter",
    idealCabinet: "Upper & lower cabinet doors",
    fastener: "#8-32 × 1\" machine screw",
    topSeries: "Goldenwarm / Hickory",
    quote: "One crisp hole. Balanced tactile weight on every Shaker door.",
    unitPrice: 3.4,
    budgetKey: "knobs",
    queryUS: "1-1/4 inch brushed brass round cabinet knobs solid 10 pack",
    queryES: "pomo redondo laton cepillado 32mm mueble cocina",
    guideSlug: "knobs-finishes-and-styles",
    pos: [91, 20],
    delayMs: 240,
    finish: "brass",
    shape: "knob",
  },
  {
    id: "appliance-pull-12",
    indexLabel: "05/12",
    pill: '12" Appliance Pull',
    title: "HEAVY APPLIANCE PULL",
    category: "Integrated Panel",
    centerToCenter: '12" (305 mm)',
    metric: "305 mm heavy-duty",
    idealCabinet: "Panel-ready fridges & pantry",
    fastener: "1/4-20 through-bolts",
    topSeries: "Amerock / Top Knobs",
    quote: "Engineered to overcome vacuum fridge-gasket seals without flexing.",
    unitPrice: 46,
    budgetKey: "appliances",
    queryUS: "12 inch heavy duty cabinet appliance pull brushed brass",
    queryES: "tirador grande 305mm frigorifico integrable cocina",
    guideSlug: "pulls-and-hole-centers",
    pos: [7, 46],
    delayMs: 300,
    finish: "brass",
    shape: "appliance",
  },
  {
    id: "backplate-shield",
    indexLabel: "06/12",
    pill: "Hole-Cover Backplate",
    title: "ESCUTCHEON BACKPLATE",
    category: "Retrofit Shield",
    centerToCenter: '3" / 3-3/4" / 5"',
    metric: "76–128 mm spans",
    idealCabinet: "Stained oak & chipped bores",
    fastener: "Sandwiched behind pull",
    topSeries: "Cosmas / Amerock",
    quote: "Hides 1990s paint halos and old screw scars with zero wood filler.",
    unitPrice: 3.1,
    budgetKey: "pulls",
    queryUS: "Cosmas cabinet pull backplate 3 inch matte black satin nickel",
    queryES: "placa embellecedora tirador cocina cubrir agujeros",
    guideSlug: "pulls-and-hole-centers",
    pos: [22, 43],
    delayMs: 360,
    finish: "bronze",
    shape: "backplate",
  },
  {
    id: "adjusta-pull",
    indexLabel: "07/12",
    pill: 'Adjusta-Pull (1"–4")',
    title: "ADJUSTABLE-POST PULL",
    category: "Vintage Retrofit",
    centerToCenter: '1-3/8" to 4" variable',
    metric: "35–102 mm sliding",
    idealCabinet: 'Odd 3-1/2" & 4-1/2" bores',
    fastener: "#8-32 sliding rear posts",
    topSeries: "Franklin Brass Adjusta-Pull",
    quote: "Slides straight into discontinued vintage holes—no drill required.",
    unitPrice: 6.2,
    budgetKey: "pulls",
    queryUS: "Franklin Brass Adjusta-Pull adjustable center to center cabinet pull",
    queryES: "tirador distancia entre agujeros ajustable mueble",
    guideSlug: "pulls-and-hole-centers",
    pos: [78, 43],
    delayMs: 420,
    finish: "nickel",
    shape: "adjusta",
  },
  {
    id: "blum-38n-hinge",
    indexLabel: "08/12",
    pill: 'Blum 38N 1/2" Hinge',
    title: "COMPACT 38N SOFT-CLOSE",
    category: "Face-Frame Hinge",
    centerToCenter: "35 mm cup bore",
    metric: "1/2\" (12.7 mm) overlay",
    idealCabinet: "US face-frame 3/4\" doors",
    fastener: "3-way cam adjustment",
    topSeries: "Blum 38N355B.08 / 39C",
    quote: "Silences slamming builder doors with integrated BLUMOTION damping.",
    unitPrice: 5.9,
    budgetKey: "hinges",
    queryUS: "Blum Compact BLUMOTION 38N355B.08 1/2 inch overlay hinge",
    queryES: "Blum bisagra cazoleta 35mm cierre suave Blumotion",
    guideSlug: "cabinet-hinges-and-overlays",
    pos: [93, 47],
    delayMs: 480,
    finish: "steel",
    shape: "hinge38",
  },
  {
    id: "euro-35mm-hinge",
    indexLabel: "09/12",
    pill: "35mm Full-Overlay Hinge",
    title: "CLIP TOP 110° EURO HINGE",
    category: "Frameless Hinge",
    centerToCenter: "35 mm cup / 110°",
    metric: "Full overlay (0 mm plate)",
    idealCabinet: "Frameless & IKEA-style boxes",
    fastener: "Snap-on tool-free CLIP",
    topSeries: "Blum 71B3550 / Salice",
    quote: "Unclip a full pantry door in two seconds—zero stripped screws.",
    unitPrice: 6.8,
    budgetKey: "hinges",
    queryUS: "Blum CLIP top BLUMOTION 71B3550 full overlay 110 degree hinge",
    queryES: "Blum CLIP top Blumotion 71B3550 bisagra recta 110",
    guideSlug: "cabinet-hinges-and-overlays",
    pos: [12, 74],
    delayMs: 540,
    finish: "nickel",
    shape: "hinge35",
  },
  {
    id: "undermount-slide",
    indexLabel: "10/12",
    pill: "Undermount Slide",
    title: "TANDEM PLUS UNDERMOUNT",
    category: "Drawer Glide",
    centerToCenter: '18" or 21" box depth',
    metric: "5/8\" (563H) / 3/4\" (563F)",
    idealCabinet: "Dovetail maple pot drawers",
    fastener: "T51.1901 locking clips",
    topSeries: "Blum TANDEM 563H / Salice",
    quote: "Invisible 100-lb soft-close glide hidden beneath your drawer box.",
    unitPrice: 39,
    budgetKey: "slides",
    queryUS: "Blum TANDEM plus BLUMOTION 563H 21 inch undermount drawer slides",
    queryES: "Blum Tandem Blumotion guias ocultas cajon cierre suave",
    guideSlug: "drawer-slides-and-glides",
    pos: [30, 77],
    delayMs: 600,
    finish: "steel",
    shape: "slide",
  },
  {
    id: "drilling-jig",
    indexLabel: "11/12",
    pill: "Hardware Drilling Jig",
    title: "CNC HARDWARE DRILLING JIG",
    category: "Install Template",
    centerToCenter: '2-1/2" to 12" span',
    metric: "Hardened 5mm bushings",
    idealCabinet: "40+ doors & Shaker drawers",
    fastener: "Reversible left/right stop",
    topSeries: "Kreg KHI-PULL-PRO / TP-1934",
    quote: "Saves one ruined Shaker door—and instantly pays for itself twice.",
    unitPrice: 44,
    budgetKey: "jig",
    queryUS: "Kreg KHI-PULL-PRO cabinet hardware jig pro",
    queryES: "Kreg plantilla perforacion tiradores muebles cocina",
    guideSlug: "drilling-jigs-and-tools",
    pos: [70, 77],
    delayMs: 660,
    finish: "blue",
    shape: "jig",
  },
  {
    id: "screw-kit-832",
    indexLabel: "12/12",
    pill: "#8-32 Truss Screw Kit",
    title: "#8-32 MACHINE SCREW KIT",
    category: "Fasteners",
    centerToCenter: '1" to 1-3/4" lengths',
    metric: "Compare vs M4 × 0.7",
    idealCabinet: "Double-front 1-1/2\" drawers",
    fastener: "Wide truss head",
    topSeries: "Breakaway / Multi-Pack",
    quote: "Stock 1-inch screws fail on drawer boxes. Pack 1-1/2\" & 1-3/4\".",
    unitPrice: 14,
    budgetKey: "jig",
    queryUS: "8-32 cabinet hardware screw assortment kit 1 inch 1-1/2 inch 1-3/4 inch",
    queryES: "tornillos M4 tiradores muebles cocina surtido 25mm 40mm 45mm",
    guideSlug: "measurement-placement-and-budget",
    pos: [88, 74],
    delayMs: 720,
    finish: "steel",
    shape: "screw",
  },
];

function finishColors(finish: HardwareOrbitItem["finish"]) {
  switch (finish) {
    case "brass":
      return { hi: "#f3dca8", mid: "#c89b54", lo: "#6f4e1d" };
    case "bronze":
      return { hi: "#a68566", mid: "#5c432c", lo: "#2a1d12" };
    case "black":
      return { hi: "#52504d", mid: "#23211f", lo: "#0b0a09" };
    case "nickel":
      return { hi: "#f1f0ec", mid: "#b9b6ae", lo: "#615e57" };
    case "blue":
      return { hi: "#60a5fa", mid: "#1d4ed8", lo: "#172554" };
    default:
      return { hi: "#e5e7eb", mid: "#9ca3af", lo: "#4b5563" };
  }
}

function HardwareArtwork({
  shape,
  finish,
  size = 64,
}: {
  shape: HardwareOrbitItem["shape"];
  finish: HardwareOrbitItem["finish"];
  size?: number;
}) {
  const c = finishColors(finish);
  const gid = `hw-${shape}-${finish}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-110"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.hi} />
          <stop offset="50%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.lo} />
        </linearGradient>
      </defs>
      {shape === "cup" && (
        <g>
          <path d="M12 46 C12 24, 68 24, 68 46 Z" fill={`url(#${gid})`} stroke={c.hi} strokeOpacity="0.4" />
          <ellipse cx="40" cy="46" rx="28" ry="6" fill={c.lo} />
          <circle cx="19" cy="41" r="2.2" fill={c.hi} />
          <circle cx="61" cy="41" r="2.2" fill={c.hi} />
        </g>
      )}
      {(shape === "bar" || shape === "euro") && (
        <g>
          <rect x={shape === "euro" ? 8 : 14} y="30" width={shape === "euro" ? 64 : 52} height="9" rx="2.5" fill={`url(#${gid})`} />
          <rect x="20" y="39" width="6" height="14" rx="1.5" fill={c.lo} />
          <rect x="54" y="39" width="6" height="14" rx="1.5" fill={c.lo} />
          <rect x={shape === "euro" ? 10 : 16} y="31.5" width={shape === "euro" ? 60 : 48} height="2" rx="1" fill={c.hi} fillOpacity="0.55" />
        </g>
      )}
      {shape === "knob" && (
        <g>
          <ellipse cx="40" cy="54" rx="9" ry="4" fill={c.lo} />
          <rect x="35" y="40" width="10" height="14" fill={c.lo} />
          <circle cx="40" cy="33" r="17" fill={`url(#${gid})`} />
          <ellipse cx="34" cy="27" rx="5.5" ry="3.5" fill="#fff" fillOpacity="0.28" transform="rotate(-25 34 27)" />
        </g>
      )}
      {shape === "appliance" && (
        <g>
          <rect x="34" y="8" width="12" height="64" rx="3" fill={`url(#${gid})`} />
          <rect x="27" y="14" width="26" height="6" rx="1.5" fill={c.lo} />
          <rect x="27" y="60" width="26" height="6" rx="1.5" fill={c.lo} />
          <rect x="36" y="10" width="2.5" height="60" rx="1" fill={c.hi} fillOpacity="0.55" />
        </g>
      )}
      {shape === "backplate" && (
        <g>
          <rect x="10" y="29" width="60" height="22" rx="5" fill={`url(#${gid})`} stroke={c.hi} strokeOpacity="0.5" />
          <rect x="15" y="34" width="50" height="12" rx="2.5" fill={c.lo} fillOpacity="0.55" />
          <circle cx="24" cy="40" r="2.8" fill="#13110e" />
          <circle cx="56" cy="40" r="2.8" fill="#13110e" />
        </g>
      )}
      {shape === "adjusta" && (
        <g>
          <rect x="10" y="32" width="60" height="10" rx="4" fill={`url(#${gid})`} />
          <rect x="20" y="36" width="40" height="2.2" rx="1" fill="#13110e" fillOpacity="0.7" />
          <rect x="24" y="42" width="5" height="12" rx="1" fill={c.lo} />
          <rect x="49" y="42" width="5" height="12" rx="1" fill={c.lo} />
          <path d="M32 48 L46 48" stroke="#c89b54" strokeWidth="2" strokeDasharray="3 2" />
        </g>
      )}
      {(shape === "hinge38" || shape === "hinge35") && (
        <g>
          <circle cx="26" cy="40" r="14" fill={`url(#${gid})`} stroke={c.lo} strokeWidth="2" />
          <circle cx="26" cy="40" r="8" fill={c.lo} />
          <rect x="34" y="33" width={shape === "hinge35" ? 36 : 26} height="14" rx="2.5" fill={`url(#${gid})`} />
          <circle cx="48" cy="40" r="2.5" fill="#13110e" />
          <circle cx={shape === "hinge35" ? 62 : 55} cy="40" r="2.2" fill="#13110e" />
        </g>
      )}
      {shape === "slide" && (
        <g>
          <path d="M10 50 L62 24 L70 30 L18 56 Z" fill={`url(#${gid})`} />
          <path d="M18 52 L58 32" stroke="#13110e" strokeWidth="2.5" />
          <circle cx="26" cy="48" r="2" fill="#f59e0b" />
          <circle cx="42" cy="40" r="2" fill="#f59e0b" />
          <circle cx="56" cy="33" r="2" fill="#f59e0b" />
        </g>
      )}
      {shape === "jig" && (
        <g>
          <rect x="12" y="20" width="56" height="9" rx="2" fill={`url(#${gid})`} />
          <rect x="35" y="20" width="10" height="44" rx="2" fill={`url(#${gid})`} />
          <rect x="14" y="42" width="52" height="6" rx="1.5" fill="#e5e7eb" />
          <circle cx="24" cy="45" r="2.5" fill="#111827" />
          <circle cx="56" cy="45" r="2.5" fill="#111827" />
        </g>
      )}
      {shape === "screw" && (
        <g>
          <ellipse cx="40" cy="19" rx="12" ry="5" fill={`url(#${gid})`} />
          <rect x="36" y="23" width="8" height="40" rx="2" fill={`url(#${gid})`} />
          {[28, 34, 40, 46, 52, 58].map((y) => (
            <line key={y} x1="35" y1={y} x2="45" y2={y + 2} stroke="#1f2937" strokeWidth="1.8" />
          ))}
        </g>
      )}
    </svg>
  );
}

export default function ChefStackHero({ publishedCount }: { publishedCount: number }) {
  const [selected, setSelected] = useState<HardwareOrbitItem | null>(null);
  const [stackIds, setStackIds] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);

  function toggleStack(item: HardwareOrbitItem) {
    setStackIds((prev) => {
      const next = prev.includes(item.id)
        ? prev.filter((id) => id !== item.id)
        : [...prev, item.id];
      return next;
    });
  }

  function sendStackToCalculator() {
    const items = ORBIT_ITEMS.filter((i) => stackIds.includes(i.id));
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent(STACK_UPDATE_EVENT, {
          detail: {
            keys: items.map((i) => i.budgetKey),
            labels: items.map((i) => i.pill),
          },
        })
      );
      const el = document.getElementById("budget-calculator");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }

  const stackItems = ORBIT_ITEMS.filter((i) => stackIds.includes(i.id));

  return (
    <section className="studio-hero relative min-h-[680px] pb-12 pt-8 lg:min-h-[760px]">
      <div className="studio-hero-grain" aria-hidden="true" />

      <div className="wrap relative z-10 flex min-h-[620px] flex-col justify-between lg:min-h-[700px]">
        {/* Top subtle monospace prompt (Chef Stack signature) */}
        <div className="text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-[#a8a29e]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c89b54]" />
            Click any piece to inspect spec receipt · Drag or tap items into your stack
          </p>
        </div>

        {/* Spatial Orbit Canvas */}
        <div className="relative my-6 flex-1 lg:my-0">
          {/* Desktop floating orbit hardware items */}
          <div className="pointer-events-none hidden lg:block">
            {ORBIT_ITEMS.map((item) => {
              const inStack = stackIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", item.id);
                    e.dataTransfer.effectAllowed = "copy";
                  }}
                  style={{
                    left: `${item.pos[0]}%`,
                    top: `${item.pos[1]}%`,
                    animationDelay: `${item.delayMs}ms`,
                  }}
                  className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="flex flex-col items-center gap-1.5 focus:outline-none"
                    aria-label={`Inspect ${item.pill} spec sheet`}
                  >
                    <div
                      className="animate-float-gentle"
                      style={{ animationDelay: `${item.delayMs * 3}ms` }}
                    >
                      <HardwareArtwork shape={item.shape} finish={item.finish} size={62} />
                    </div>
                    <span
                      className={`stack-pill animate-pill-reveal ${inStack ? "stack-pill-active" : ""}`}
                      style={{ animationDelay: `${item.delayMs}ms` }}
                    >
                      {inStack ? "✓ " : ""}
                      {item.pill}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Center Focal Headline & Stack Badge */}
          <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center justify-center py-6 text-center lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[44%] lg:-translate-x-1/2 lg:-translate-y-1/2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e5c68f]/35 bg-[#f5f1e6] px-4 py-1.5 font-mono text-[11px] font-semibold text-[#181614] shadow-lg">
              <span>Cabinet Hardware Stack</span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#181614] text-[10px] text-[#f5f1e6]">
                +
              </span>
            </span>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#f5f1e6] sm:text-5xl">
              Match Every Hole Center.{" "}
              <span className="text-[#e5c68f]">Price Your Whole Kitchen.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#c9c2b6] sm:text-base">
              Stop guessing between 3-3/4&Prime; (96mm) and 4&Prime; bores. Match compatible pulls,
              knobs, hinges, and slides by exact hole spacing, screw thread, and finish—plus inspect
              real Amazon US multi-pack costs.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/#matcher" className="btn btn-brass px-5 py-2.5 text-xs">
                Launch Hole Matcher ↓
              </Link>
              <Link href="/#featured-reviews" className="rounded-full border border-[#8f8a81]/50 bg-[#1e1914]/80 px-5 py-2.5 font-display text-xs font-bold text-[#f5f1e6] transition-colors hover:border-[#f5f1e6] hover:bg-[#f5f1e6] hover:text-[#181614]">
                20 Photo Reviews
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-[#9c9589]">
              <span>64mm–305mm CC Math</span>
              <span>·</span>
              <span>#8-32 vs M4 Screws</span>
              <span>·</span>
              <span>{publishedCount} Live Guides</span>
            </div>
          </div>

          {/* Mobile / Tablet responsive tactile grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
            {ORBIT_ITEMS.map((item) => {
              const inStack = stackIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`group flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition-colors ${
                    inStack
                      ? "border-[#f5f1e6] bg-[#2a2218]"
                      : "border-white/10 bg-[#1a1612]/80 hover:border-[#c89b54]/50"
                  }`}
                >
                  <HardwareArtwork shape={item.shape} finish={item.finish} size={46} />
                  <span className="font-mono text-[10px] text-[#e8e3d9]">
                    {inStack ? "✓ " : ""}
                    {item.pill}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Floating Stack Dock (Chef Stack Drag-Drop Target) */}
        <div className="relative z-20 flex justify-center pt-2">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const id = e.dataTransfer.getData("text/plain");
              const found = ORBIT_ITEMS.find((i) => i.id === id);
              if (found && !stackIds.includes(found.id)) {
                setStackIds((prev) => [...prev, found.id]);
              }
            }}
            className={`flex flex-wrap items-center justify-center gap-3 rounded-full border px-5 py-2.5 backdrop-blur-md transition-all ${
              dragOver
                ? "scale-105 border-[#e5c68f] bg-[#2e2318] shadow-[0_0_30px_rgba(200,155,84,0.45)]"
                : stackItems.length > 0
                ? "border-[#f5f1e6]/70 bg-[#241e17]/95"
                : "border-[#8f8a81]/45 bg-[#1b1713]/85"
            }`}
          >
            {stackItems.length === 0 ? (
              <span className="font-mono text-xs text-[#d6d0c4]">
                {dragOver ? "Drop here to add to stack +" : "Create your hardware stack — drop or inspect items above"}
              </span>
            ) : (
              <>
                <span className="font-mono text-xs font-semibold text-[#f5f1e6]">
                  {stackItems.length} {stackItems.length === 1 ? "item" : "items"} selected
                </span>
                <span className="hidden max-w-[260px] truncate font-mono text-[10px] text-[#c89b54] sm:inline">
                  {stackItems.map((i) => i.pill).join(" · ")}
                </span>
                <button
                  type="button"
                  onClick={sendStackToCalculator}
                  className="rounded-full bg-[#f5f1e6] px-3.5 py-1 font-mono text-[11px] font-bold text-[#181614] transition-transform hover:scale-105"
                >
                  Build Budget →
                </button>
                <button
                  type="button"
                  onClick={() => setStackIds([])}
                  className="font-mono text-[10px] text-[#8f8a81] hover:text-[#f5f1e6]"
                  aria-label="Clear stack"
                >
                  Clear
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Click-to-Inspect Depth-of-Field Blur Overlay + Serrated Spec Receipt (Chef Stack Signature) */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} specification receipt`}
        >
          <div
            className="grid w-full max-w-3xl items-center gap-8 md:grid-cols-[0.85fr_1.15fr]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Enlarged crisp foreground hardware piece */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#c89b54]/30 bg-radial from-[#2e2318] to-[#13110e] shadow-2xl">
                <HardwareArtwork shape={selected.shape} finish={selected.finish} size={136} />
              </div>
              <span className="mt-4 stack-pill stack-pill-active">{selected.pill}</span>
            </div>

            {/* Serrated Parchment Editorial Receipt Card */}
            <div className="receipt-card mx-auto w-full max-w-md p-6 sm:p-7">
              <div className="flex items-start justify-between border-b border-dashed border-[#181614]/30 pb-3">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#57534e]">
                    CABINETPULLMATCH · SPEC SHEET
                  </div>
                  <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#181614]">
                    {selected.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-md border border-[#181614]/20 px-2 py-0.5 font-mono text-xs font-bold text-[#181614] hover:bg-[#181614] hover:text-[#f5f1e6]"
                  aria-label="Close spec receipt"
                >
                  ✕
                </button>
              </div>

              <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-wider text-[#57534e]">
                <span>ITEM {selected.indexLabel}</span>
                <span>{selected.category}</span>
              </div>

              <dl className="mt-4 space-y-2.5 font-mono text-[11px] text-[#181614]">
                {[
                  ["CENTER-TO-CENTER", selected.centerToCenter],
                  ["METRIC SPEC", selected.metric],
                  ["IDEAL CABINET", selected.idealCabinet],
                  ["FASTENER", selected.fastener],
                  ["TOP AMAZON LINE", selected.topSeries],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-baseline">
                    <dt className="shrink-0 font-semibold text-[#57534e]">{label}</dt>
                    <span className="receipt-leader" aria-hidden="true" />
                    <dd className="shrink-0 text-right font-bold">{val}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 border-y border-dashed border-[#181614]/25 py-3 font-serif text-lg italic leading-snug text-[#292524]">
                &ldquo;{selected.quote}&rdquo;
              </p>

              <div className="mt-5 flex flex-col gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleStack(selected)}
                    className="btn btn-dark flex-1 px-4 py-2 text-xs"
                  >
                    {stackIds.includes(selected.id) ? "✓ In Your Stack" : "+ Add to Stack"}
                  </button>
                  <Link
                    href={`/${selected.guideSlug}/`}
                    onClick={() => setSelected(null)}
                    className="btn btn-ghost px-4 py-2 text-xs"
                  >
                    Hub Guides
                  </Link>
                </div>
                <AmazonButton
                  target={{ queryUS: selected.queryUS, queryES: selected.queryES }}
                  label={`Compare ${selected.topSeries.split("/")[0].trim()} on Amazon`}
                  className="btn btn-amazon w-full py-2.5 text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
