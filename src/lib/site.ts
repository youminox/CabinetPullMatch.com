export const SITE_NAME = "CabinetPullMatch";
export const SITE_DOMAIN = "CabinetPullMatch.com";
export const SITE_URL = "https://cabinetpullmatch.com";
export const SITE_TAGLINE =
  "Cabinet Pull Hole-Center Matcher, Hardware Reviews & Kitchen Budget Calculator";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;
export const MAX_PROJECT_IMAGES = 20;
export const LAUNCH_DATE_ISO = "2026-12-17";
export const REVALIDATE_SECONDS = 86400;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
  day1Target: number;
  defaultCatalogKey: string;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "pulls-and-hole-centers",
    name: "Cabinet Pulls, Hole-Center Compatibility & Backplates",
    shortName: "Pulls & Hole Centers",
    eyebrow: "Center-to-Center Fit",
    description:
      "Match exact center-to-center hole spacing (64mm to 305mm, vintage 3-1/2\" & 4-1/2\", and adjustable-post pulls), compare solid brass vs zinc bar pulls, cup pulls, appliance pulls, and hole-cover backplates.",
    transactionalTarget: 34,
    informationalTarget: 25,
    imageTarget: 5,
    day1Target: 10,
    defaultCatalogKey: "AMEROCK_STATURE_5IN",
  },
  {
    id: "knobs-finishes-and-styles",
    name: "Cabinet Knobs, Finishes, Latches & Cabinet Pairings",
    shortName: "Knobs & Finishes",
    eyebrow: "Finish Matching & Style",
    description:
      "Compare solid brass mushroom knobs, knurled T-bars, crystal and porcelain knobs, magnetic catches, and exact finish matches across Champagne Bronze, Matte Black, Satin Nickel, and Oil-Rubbed Bronze.",
    transactionalTarget: 29,
    informationalTarget: 23,
    imageTarget: 4,
    day1Target: 9,
    defaultCatalogKey: "GOLDENWARM_BRASS_KNOBS",
  },
  {
    id: "cabinet-hinges-and-overlays",
    name: "Concealed & Face-Frame Cabinet Hinges & Overlays",
    shortName: "Cabinet Hinges",
    eyebrow: "Overlays & Soft-Close",
    description:
      "Face-frame compact hinges (1/2\" to 1-3/8\" overlay), frameless 35mm European CLIP top soft-close hinges, lazy-Susan corner hinges, damper add-ons, and 3-way door adjustment guides.",
    transactionalTarget: 21,
    informationalTarget: 21,
    imageTarget: 3,
    day1Target: 8,
    defaultCatalogKey: "BLUM_COMPACT_38N",
  },
  {
    id: "drawer-slides-and-glides",
    name: "Undermount, Ball-Bearing Drawer Slides & Pull-Outs",
    shortName: "Drawer Slides",
    eyebrow: "Glides & Load Ratings",
    description:
      "Undermount soft-close glides (Blum TANDEM, Salice Futura, Grass Dynapro), 100-lb to 250-lb side-mount ball-bearing slides, center-mount repairs, side-clearance math, and pull-out trash kits.",
    transactionalTarget: 18,
    informationalTarget: 20,
    imageTarget: 3,
    day1Target: 8,
    defaultCatalogKey: "BLUM_TANDEM_563H",
  },
  {
    id: "drilling-jigs-and-tools",
    name: "Cabinet Hardware Jigs, 35mm Hinge Jigs & Install Tools",
    shortName: "Jigs & Tools",
    eyebrow: "Precision Installation",
    description:
      "Compare Kreg, True Position Tools, King&Charles, and Milescraft drilling templates, 35mm Forstner hinge boring jigs, #8-32 screw cutters, Vix bits, and tear-out-free drilling workflows.",
    transactionalTarget: 17,
    informationalTarget: 18,
    imageTarget: 3,
    day1Target: 8,
    defaultCatalogKey: "KREG_KHI_PULL_PRO",
  },
  {
    id: "measurement-placement-and-budget",
    name: "Hardware Placement Math, Screw Sizing & Kitchen Budgets",
    shortName: "Placement & Budgets",
    eyebrow: "Sizing & Remodel ROI",
    description:
      "Exact Shaker rail/stile placement coordinates, 1/3 drawer proportion rules, whole-kitchen piece counts, complete makeover bundles under $100, and rental/flipper ROI checklists.",
    transactionalTarget: 6,
    informationalTarget: 18,
    imageTarget: 2,
    day1Target: 7,
    defaultCatalogKey: "RAVINTE_30PACK_5IN",
  },
];

export const CLUSTER_MAP = new Map<string, ClusterDef>(CLUSTERS.map((c) => [c.id, c]));

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTER_MAP.get(id);
}

export function isClusterSlug(slug: string): boolean {
  return CLUSTER_MAP.has(slug);
}
