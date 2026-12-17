export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonLinkTarget {
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
}

export interface AmazonProductRecommendation extends AmazonLinkTarget {
  id: string;
  badge: string;
  brand: string;
  model: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  ctaLabel: string;
  estimatedPrice: string;
}

export function buildAmazonUrl(product: AmazonLinkTarget, region: AmazonStoreRegion): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CABINET_HARDWARE_CATALOG: Record<string, AmazonProductRecommendation> = {
  AMEROCK_STATURE_5IN: {
    id: "amerock-stature-5in",
    badge: "Designer Finish · 128mm (5-1/16\")",
    brand: "Amerock",
    model: "Stature / Blackrock Golden Champagne",
    title: "Amerock Stature 5-1/16\" (128mm) Cabinet Pull — Golden Champagne",
    subtitle:
      "Heavy die-cast zinc transitional pull engineered to match Delta Champagne Bronze kitchen faucets with exact #8-32 mounting hardware.",
    features: [
      "5-1/16\" (128mm) center-to-center fits 15\"–24\" drawers under the 1/3 proportion rule",
      "Solid zinc alloy body eliminates hollow-tube rattle and post flex",
      "Includes #8-32 x 1\" & 1-1/2\" breakaway/truss machine screws",
    ],
    cluster: "pulls-and-hole-centers",
    queryUS: "Amerock Stature 5-1/16 inch 128mm cabinet pull golden champagne",
    queryES: "tirador mueble cocina 128mm laton cepillado bronce champan",
    ctaLabel: "Check Amerock Pulls on Amazon",
    estimatedPrice: "$6–$10 / pc",
  },
  RAVINTE_30PACK_5IN: {
    id: "ravinte-30pack-5in",
    badge: "Best Value Multi-Pack · Whole Kitchen",
    brand: "Ravinte",
    model: "Square Bar 30-Pack (ST12 / Matte Black)",
    title: "Ravinte 30-Pack Matte Black & Brushed Brass Cabinet Pulls (3\" to 5\")",
    subtitle:
      "Single-dye-lot bulk cabinet pull packs in 3\" (76mm), 3-3/4\" (96mm), and 5\" (128mm) center-to-center for full kitchen refreshes under $50.",
    features: [
      "Available in matched 10, 25, 30 & 50-packs so every door shares one finish batch",
      "Includes two screw lengths (1\" & 1.75\" breakaway #8-32) for doors and drawers",
      "Clean square-foot architectural profile suits modern Shaker & slab fronts",
    ],
    cluster: "measurement-placement-and-budget",
    queryUS: "Ravinte 30 pack matte black cabinet pulls 3 inch 5 inch square",
    queryES: "Ravinte pack 30 tiradores cocina negro mate acero inoxidable",
    ctaLabel: "Compare Ravinte Packs on Amazon",
    estimatedPrice: "$32–$48 / 30-pack",
  },
  ASIDRAMA_SOLID_ZINC: {
    id: "asidrama-solid-zinc",
    badge: "Heavy-Duty Solid Zinc · 10-Pack",
    brand: "Asidrama",
    model: "Brushed Brass Square Bar (10-Pack)",
    title: "Asidrama 10-Pack Solid Zinc Brushed Brass & Knurled Cabinet Pulls",
    subtitle:
      "Stepped architectural weight and soft-chamfered edges offering boutique-level feel at mid-range multi-pack pricing.",
    features: [
      "Solid zinc alloy construction with durable satin-brass electroplated finish",
      "Individually poly-bagged to prevent transit scratches on brushed faces",
      "Sizes from 3\" (76mm) up to 12\" (305mm) for coordinated pot drawers",
    ],
    cluster: "pulls-and-hole-centers",
    queryUS: "Asidrama 10 pack brushed brass cabinet pulls 5 inch 128mm",
    queryES: "tiradores laton cepillado dorado mate 128mm pack 10",
    ctaLabel: "Check Asidrama Pulls on Amazon",
    estimatedPrice: "$22–$36 / 10-pack",
  },
  FRANKLIN_BRASS_ADJUSTA: {
    id: "franklin-brass-adjusta",
    badge: "No-Redrill Retrofit · 1\" to 4\"",
    brand: "Franklin Brass",
    model: "Adjusta-Pull Adjustable Hole-Center",
    title: "Franklin Brass Adjusta-Pull Adjustable Center-to-Center Pull",
    subtitle:
      "Sliding threaded rear posts fit odd vintage 2-1/2\", 3-1/2\", 3-3/4\", and 4\" holes cleanly without wood filler or drilling new holes.",
    features: [
      "Adjusts continuously from 1-3/8\" to 4\" (35mm–102mm) center-to-center",
      "Wide baseplate footprint masks old paint halos and minor tear-out",
      "Backed by Fortune Brands finish warranty in Satin Nickel, Matte Black & Bronze",
    ],
    cluster: "pulls-and-hole-centers",
    queryUS: "Franklin Brass Adjusta-Pull adjustable hole center cabinet pull",
    queryES: "tirador mueble distancia agujeros ajustable retro cocina",
    ctaLabel: "See Adjusta-Pull on Amazon",
    estimatedPrice: "$5–$8 / pc",
  },
  COSMAS_BACKPLATE_SET: {
    id: "cosmas-backplate-set",
    badge: "Hole-Cover Shield · Contractor Value",
    brand: "Cosmas",
    model: "305 / 4392 Series & Escutcheon Backplates",
    title: "Cosmas Cabinet Pull Backplates & Contractor Multi-Pack Hardware",
    subtitle:
      "Wholesale-priced solid metal pulls and beveled backplates built for landlords, flippers, and hiding worn bore holes on stained oak.",
    features: [
      "Conceals oversized, chipped, or mismatched screw holes without repainting",
      "Matches standard 3\" (76mm), 3-3/4\" (96mm), and 5\" (128mm) pull footprints",
      "No retail-brand markup — ideal for 40+ piece rental & remodel budgets",
    ],
    cluster: "pulls-and-hole-centers",
    queryUS: "Cosmas cabinet pull backplates 3 inch 3-3/4 inch satin nickel matte black",
    queryES: "placas embellecedoras tiradores mueble cocina cubrir agujeros",
    ctaLabel: "Browse Cosmas Sets on Amazon",
    estimatedPrice: "$18–$34 / pack",
  },
  GOLDENWARM_BRASS_KNOBS: {
    id: "goldenwarm-brass-knobs",
    badge: "Modern Gold / Brass · Door & Vanity",
    brand: "Goldenwarm",
    model: "Brushed Brass Mushroom & Square Knobs",
    title: "Goldenwarm Solid Zinc Brushed Brass Cabinet Knobs (1-1/4\" / 32mm)",
    subtitle:
      "Warm satin gold single-hole knobs and T-bars that resist fingerprint smudging on white Shaker, navy, and sage green cabinets.",
    features: [
      "1-1/4\" (32mm) diameter — ergonomic sweet spot for standard upper & lower doors",
      "Pairs cleanly with 5\" and 6-5/16\" Goldenwarm brushed brass drawer pulls",
      "Deep-tapped #8-32 core with 1\" and 1.57\" mounting screws included",
    ],
    cluster: "knobs-finishes-and-styles",
    queryUS: "Goldenwarm brushed brass cabinet knobs round square 10 pack",
    queryES: "Goldenwarm pomos dorados cepillados mueble cocina cajon",
    ctaLabel: "Check Goldenwarm Knobs on Amazon",
    estimatedPrice: "$16–$28 / 10-pack",
  },
  HICKORY_SKYLARK_BOLDEN: {
    id: "hickory-skylark-bolden",
    badge: "Heritage Designer · Heavy Weight",
    brand: "Hickory Hardware",
    model: "Skylark / Bolden / Studio Collection",
    title: "Hickory Hardware Skylark & Bolden Heavy-Weight Pulls and Knobs",
    subtitle:
      "Over 125 years of Michigan hardware engineering delivering crisp architectural chamfers, knurled textures, and thick PVD-style coatings.",
    features: [
      "Substantial solid-metal heft compared to thin hollow Amazon economy bars",
      "Coordinated suite spanning knobs, cup pulls, 5\"–12\" pulls & appliance pulls",
      "Available in Elusive Golden, Satin Brass, Black Iron & Vibra Pewter",
    ],
    cluster: "knobs-finishes-and-styles",
    queryUS: "Hickory Hardware Skylark Bolden cabinet pull satin brass",
    queryES: "tiradores cocina gama alta laton satinado diseno industrial",
    ctaLabel: "View Hickory Hardware on Amazon",
    estimatedPrice: "$7–$15 / pc",
  },
  BLUM_COMPACT_38N: {
    id: "blum-compact-38n",
    badge: "Industry Standard · Face-Frame 1/2\"",
    brand: "Blum",
    model: "Compact 38N (38N355B.08) / 39C BLUMOTION",
    title: "Blum Compact 38N & 39C BLUMOTION Soft-Close Face-Frame Hinges",
    subtitle:
      "The benchmark US face-frame 1/2\" and 1-1/4\" overlay concealed hinges with integrated hydraulic BLUMOTION damping and 3-way cam adjustment.",
    features: [
      "105°–110° opening angle with integrated deactivation switch for light doors",
      "One-piece wrap-around mount fits standard 3/4\" US face frames cleanly",
      "35mm cup bore (1/2\"–7/16\" depth) with tool-free cam height/side/depth leveling",
    ],
    cluster: "cabinet-hinges-and-overlays",
    queryUS: "Blum Compact BLUMOTION 38N355B.08 1/2 inch overlay soft close hinge",
    queryES: "Blum bisagra cazoleta 35mm cierre suave Blumotion cocina",
    ctaLabel: "Check Blum Hinges on Amazon",
    estimatedPrice: "$5–$8 / hinge",
  },
  BLUM_CLIP_TOP_71B: {
    id: "blum-clip-top-71b",
    badge: "Frameless Euro 35mm · Full Overlay",
    brand: "Blum",
    model: "CLIP top BLUMOTION 71B3550 (110°)",
    title: "Blum CLIP top BLUMOTION 71B3550 110° Full-Overlay Euro Hinges",
    subtitle:
      "Austrian-engineered snap-on concealed hinges for frameless European cabinets, pairing effortlessly with 0mm cruciform mounting plates.",
    features: [
      "Tool-free CLIP detachment lets you remove cabinet doors in 2 seconds",
      "Silent adaptive soft-close built directly inside the 35mm hinge cup",
      "Spiral-tech depth adjustment screw eliminates loosening on heavy MDF doors",
    ],
    cluster: "cabinet-hinges-and-overlays",
    queryUS: "Blum CLIP top BLUMOTION 71B3550 110 degree full overlay hinge",
    queryES: "Blum CLIP top Blumotion 71B3550 bisagra 110 grados",
    ctaLabel: "Compare Blum 71B3550 on Amazon",
    estimatedPrice: "$6–$9 / hinge",
  },
  BLUM_TANDEM_563H: {
    id: "blum-tandem-563h",
    badge: "Concealed Undermount · 100 lb",
    brand: "Blum",
    model: "TANDEM plus BLUMOTION 563H (21\")",
    title: "Blum TANDEM plus BLUMOTION 563H Undermount Soft-Close Drawer Slides",
    subtitle:
      "Full-extension concealed glides hidden beneath dovetail maple drawers (for 1/2\" to 5/8\" drawer box sides; use 563F for 3/4\" sides).",
    features: [
      "100-lb static / 90-lb dynamic load capacity for cast-iron & heavy dish drawers",
      "Four-dimensional orange T51.1901 locking devices level drawer fronts in seconds",
      "Requires rear mounting brackets when installed in US face-frame cabinets",
    ],
    cluster: "drawer-slides-and-glides",
    queryUS: "Blum TANDEM plus BLUMOTION 563H 21 inch undermount drawer slides",
    queryES: "Blum Tandem Blumotion guias ocultas cajon cierre suave",
    ctaLabel: "Check Blum TANDEM on Amazon",
    estimatedPrice: "$34–$48 / pair",
  },
  ACCURIDE_3832EC: {
    id: "accuride-3832ec",
    badge: "Side-Mount Pro · 100 lb Easy-Close",
    brand: "Accuride",
    model: "3832EC Easy-Close (18\" / 22\")",
    title: "Accuride 3832EC Full-Extension Ball-Bearing Soft-Close Drawer Slides",
    subtitle:
      "Commercial-grade steel ball-bearing side-mount slides with cam drawer adjusters and lever disconnect for kitchen, bath & shop retrofits.",
    features: [
      "Exact 1/2\" (12.7mm) side-clearance per side (1\" total narrower than opening)",
      "100-lb rated with anti-rebound Easy-Close dampened pull-in mechanism",
      "Front cam adjuster lets you tweak drawer height ±1/8\" after mounting",
    ],
    cluster: "drawer-slides-and-glides",
    queryUS: "Accuride 3832EC 22 inch 18 inch soft close drawer slides",
    queryES: "guias cajon extraccion total cierre suave bolas 45mm 45kg",
    ctaLabel: "See Accuride 3832EC on Amazon",
    estimatedPrice: "$28–$42 / pair",
  },
  KREG_KHI_PULL_PRO: {
    id: "kreg-khi-pull-pro",
    badge: "Best DIY / Pro Jig · Aluminum",
    brand: "Kreg",
    model: "KHI-PULL-PRO Cabinet Hardware Jig Pro",
    title: "Kreg KHI-PULL-PRO & True Position TP-1934 Cabinet Hardware Jigs",
    subtitle:
      "Reversible, hardened-steel bushing drilling templates that eliminate crooked holes across 40+ kitchen doors and wide drawers.",
    features: [
      "Handles single knobs, 2-1/2\" to 12\" center-to-center pulls & recessed Shaker panels",
      "Hardened steel 3/16\" (4.8mm) drill guides prevent bit drift & bushing ovaling",
      "Built-in imperial & metric laser-etched scales flip left-to-right instantly",
    ],
    cluster: "drilling-jigs-and-tools",
    queryUS: "Kreg KHI-PULL-PRO cabinet hardware jig pro",
    queryES: "Kreg plantilla perforacion tiradores pomos muebles cocina",
    ctaLabel: "Check Kreg Jig on Amazon",
    estimatedPrice: "$39–$79",
  },
  TRUE_POSITION_TP1934: {
    id: "true-position-tp1934",
    badge: "Contractor Gold Standard · ±0.0002\"",
    brand: "True Position Tools",
    model: "TP-1934 Cabinet Hardware Jig",
    title: "True Position Tools TP-1934 Original Cabinet Hardware Jig",
    subtitle:
      "CNC-machined aircraft-grade anodized aluminum jig trusted by professional US cabinetmakers for repeatable zero-error installations.",
    features: [
      "Case-hardened 5mm steel bushings guaranteed accurate across thousands of bores",
      "Breaks down flat into a custom blow-molded carrying case in 15 seconds",
      "Reaches up to 5-1/4\" from edge for wide-rail Shaker & raised-panel doors",
    ],
    cluster: "drilling-jigs-and-tools",
    queryUS: "True Position Tools TP-1934 cabinet hardware jig",
    queryES: "plantilla profesional aluminio instalacion tiradores cajones",
    ctaLabel: "Check TP-1934 on Amazon",
    estimatedPrice: "$199–$229",
  },
};

export function getCatalogItem(key: string): AmazonProductRecommendation {
  return CABINET_HARDWARE_CATALOG[key] || CABINET_HARDWARE_CATALOG.AMEROCK_STATURE_5IN;
}
