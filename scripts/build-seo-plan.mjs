#!/usr/bin/env node
/**
 * Builds the 250-item hand-curated, zero-overlap SEO plan for CabinetPullMatch.com.
 * - 125 transactional (1,200-1,800 words, min 1,100) + 125 informational (900-1,300 words, min 850)
 * - 20% Day-1 active wave = 50 items (seoStatus: "indexed", releaseAt: "2026-12-17")
 *   including 100% of the 20 requiresImage: true transactional items (C1:5, C2:4, C3:3, C4:3, C5:3, C6:2)
 *   and distributed across clusters: C1:10, C2:9, C3:8, C4:8, C5:8, C6:7
 * - 80% Vault drip wave = 200 items (seoStatus: "vault") released across 120 days (2026-12-18 to 2027-04-16)
 *   at 50/month (20%/month): 20 days of 2 items + 10 days of 1 item per 30-day cycle,
 *   ordered Round-Robin across clusters C1..C6 alternating transactional & informational.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-17";

function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

// Helper to ensure title stays 50-60 chars and metaDescription stays 140-155 chars naturally
function fitTitle(raw) {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length >= 48 && clean.length <= 62) return clean;
  if (clean.length > 62) {
    const cut = clean.slice(0, 60).replace(/\s+\S*$/, "").replace(/[:\-–&|]+$/, "").trim();
    return cut.length >= 44 ? cut : clean.slice(0, 60).trim();
  }
  return clean;
}

function fitMeta(raw) {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= 156 && clean.length >= 132) return clean;
  if (clean.length > 156) {
    return clean.slice(0, 154).replace(/\s+\S*$/, "").replace(/[,;:\-]+$/, "").trim() + ".";
  }
  return clean;
}

/**
 * Each tuple: [slug, primaryKeyword, title, metaDescription, brands[], imageBriefOrNull, day1Priority]
 * day1Priority: true for flagship Day-1 candidates (all 20 image items are automatically Day-1)
 */

const C1_TRANS = [
  ["best-5-inch-128mm-cabinet-pulls", "best 5 inch 128mm cabinet pulls", "Best 5-Inch (128mm) Kitchen Cabinet Pulls Compared", "Compare top 5-inch (128mm) cabinet pulls on Amazon: Amerock Stature, Asidrama, Ravinte, and Hickory Hardware across weight, screw specs, and finish durability.", ["Amerock Stature 5-1/16\"", "Asidrama 128mm Brushed Brass 10-Pack", "Ravinte 5\" Square Bar 30-Pack", "Hickory Hardware Skylark 128mm", "Goldenwarm LSJ12GD 5\" Pull"], "Close-up architectural photograph of a satin champagne bronze 5-inch square bar cabinet pull mounted horizontally on a crisp warm-white Shaker kitchen drawer front", true],
  ["best-3-inch-76mm-cabinet-pulls", "best 3 inch 76mm cabinet pulls", "Best 3-Inch (76mm) Cabinet Pulls for Kitchens & Baths", "Upgrade legacy 3-inch (76mm) cabinet holes without drilling. We compare Ravinte, Amerock Candler, Cosmas 305, Franklin Brass, and Asidrama 3-inch pulls.", ["Ravinte 3\" Matte Black 30-Pack", "Amerock Candler 3\" (76mm)", "Cosmas 305BAB 3\" Pull", "Franklin Brass Classic Bar 3\"", "Asidrama 3\" Solid Zinc 10-Pack"], "Three-quarter editorial shot of matte black 3-inch cabinet bar pulls installed on natural rift-sawn white oak lower kitchen drawers in soft daylight", true],
  ["best-3-3-4-inch-96mm-cabinet-pulls", "best 3-3/4 inch 96mm cabinet pulls", "Best 3-3/4-Inch (96mm) Cabinet Handles on Amazon", "Exact-fit 3-3/4-inch (96mm) cabinet pulls that won't mismatch 4-inch bores. Compare Amerock Blackrock, Ravinte 96mm, Cosmas 4392, and Goldenwarm.", ["Amerock Blackrock 96mm", "Ravinte 96mm Euro Bar 30-Pack", "Cosmas 4392SN 3-3/4\"", "Goldenwarm 96mm Brushed Brass", "Hickory Hardware Studio 96mm"], "Side-angle sunlit kitchen detail showing brushed satin nickel 96mm cabinet handles on warm greige painted flat-panel cabinet drawers", true],
  ["best-cup-bin-pulls-shaker-drawers", "best cup pulls for shaker drawers", "Best Cup & Bin Pulls for Shaker Kitchen Drawers", "No-snag cup and bin pulls for farmhouse and transitional kitchens. Compare Amerock Highland Ridge, Franklin Brass, Hickory Hardware, and Goo-Ki cup pulls.", ["Amerock Highland Ridge Cup Pull", "Franklin Brass Classic Farmhouse Cup Pull", "Hickory Hardware Williamsburg Cup Pull", "Goo-Ki Antique Brass Bin Pull", "Cosmas 4131ORB Cup Pull"], "45-degree editorial macro photograph of an aged antique brass cup bin pull mounted on a muted sage green Shaker drawer beneath a honed marble countertop", true],
  ["best-12-to-18-inch-appliance-pulls", "best cabinet appliance pulls", "Best 12- to 18-Inch Appliance Pulls for Fridges", "Heavy-duty appliance pulls built for panel-ready refrigerators and dishwashers. Compare Amerock Monument, Top Knobs Ashnden, Hickory Hardware, and Richelieu.", ["Amerock Monument 12\" Appliance Pull", "Top Knobs Ashnden 12\" & 18\"", "Hickory Hardware Skylark Appliance Pull", "Asidrama 12-5/8\" Heavy Pull", "Richelieu Contemporary 18\" Pull"], "Vertical architectural eye-level photograph of a heavy brushed brass 12-inch appliance pull installed on a rich American walnut panel-ready refrigerator door", true],
  ["best-adjustable-hole-center-pulls", "best adjustable hole center cabinet pulls", "Best Adjustable Hole-Center Cabinet Pulls (No Drill)", "Replace odd vintage cabinet holes without wood filler. Compare Franklin Brass Adjusta-Pull, Liberty Adjustable Center-to-Center, and Amerock retrofit pulls.", ["Franklin Brass Adjusta-Pull 1-3/8\"–4\"", "Liberty Adjustable Center-to-Center", "Amerock BPR7560 Retrofit", "Cosmas Adjustable Slot Pull"], null, true],
  ["best-4-inch-102mm-cabinet-pulls", "best 4 inch 102mm cabinet pulls", "Best True 4-Inch (102mm) Cabinet Pulls Compared", "True 4-inch (101.6mm) pulls that drop cleanly into 4-inch bores—never 96mm. Compare Amerock Allison, Liberty, Franklin Brass, and Cosmas 4-inch handles.", ["Amerock Allison Value 4\"", "Cosmas 161 Series 4\" Pull", "Franklin Brass Modern Arch 4\"", "Liberty Mandara 4\" Pull"], null, false],
  ["best-6-5-16-inch-160mm-cabinet-pulls", "best 6-5/16 inch 160mm cabinet pulls", "Best 6-5/16-Inch (160mm) Pulls for Wide Drawers", "Balanced 160mm (6-5/16\") cabinet pulls for 18\"–27\" drawers. Compare Amerock Stature, Asidrama 160mm, Ravinte 160mm, Goldenwarm, and Hickory Hardware.", ["Amerock Stature 160mm", "Asidrama 6-5/16\" Solid Zinc", "Ravinte 160mm 15-Pack", "Goldenwarm 160mm Brushed Brass", "Hickory Hardware Bolden 160mm"], null, false],
  ["best-7-9-16-inch-192mm-cabinet-pulls", "best 7-9/16 inch 192mm cabinet pulls", "Best 7-9/16-Inch (192mm) Wide Drawer Pulls", "Single-pull 192mm (7-9/16\") handles engineered for 24\"–30\" pot drawers. Compare Amerock Blackrock, Asidrama, Ravinte, and Hickory Hardware 192mm pulls.", ["Amerock Blackrock 192mm", "Asidrama 7-1/2\" (192mm) Pull", "Ravinte 192mm Stainless Bar", "Hickory Hardware Skylark 192mm"], null, false],
  ["best-8-13-16-inch-224mm-cabinet-pulls", "best 8-13/16 inch 224mm cabinet pulls", "Best 8-13/16-Inch (224mm) Oversized Drawer Pulls", "Oversized 224mm cabinet pulls for deep 27\"–36\" kitchen island drawers. Compare Top Knobs, Amerock Monument, Asidrama 224mm, and Goldenwarm.", ["Amerock Monument 224mm", "Top Knobs Channing 224mm", "Asidrama 8-4/5\" (224mm)", "Goldenwarm 224mm Matte Black"], null, false],
  ["best-10-inch-256mm-pot-drawer-pulls", "best 10 inch 256mm cabinet pulls", "Best 10-Inch (256mm) & 12-Inch Pot Drawer Pulls", "Long 256mm and 305mm pulls for extra-wide 30\"–42\" drawers and pantries. Compare Amerock, Asidrama, Ravinte 10-inch, and Hickory Hardware.", ["Amerock Stature 256mm", "Asidrama 10\" (256mm) 5-Pack", "Ravinte 10-1/16\" Bar Pull", "Hickory Hardware Twist 256mm"], null, false],
  ["best-2-1-2-inch-64mm-cabinet-pulls", "best 2-1/2 inch 64mm cabinet pulls", "Best 2-1/2-Inch (64mm) Small Cabinet & Vanity Pulls", "Compact 64mm (2-1/2\") pulls for narrow spice drawers, linen towers, and small vanities. Compare Amerock, Cosmas, Franklin Brass, and Liberty 64mm pulls.", ["Amerock Allison 64mm", "Cosmas 305 2-1/2\" Pull", "Franklin Brass 64mm Cup Pull", "Liberty Classic 64mm"], null, false],
  ["best-3-1-2-and-4-1-2-vintage-pulls", "best 3-1/2 inch vintage cabinet pulls", "Best 3-1/2\" & 4-1/2\" Vintage Replacement Pulls", "Hard-to-find 3-1/2-inch and 4-1/2-inch center-to-center pulls plus retrofit backplates for 1950s–1980s US kitchens and oak dressers.", ["Franklin Brass Adjusta-Pull", "Amerock Everyday Heritage 3-1/2\"", "Goo-Ki Vintage 4-1/2\" Pull", "Liberty 3-1/2\" Bail Pull"], null, false],
  ["best-edge-finger-tab-cabinet-pulls", "best edge finger tab cabinet pulls", "Best Edge & Finger Tab Cabinet Pulls Compared", "Sleek top-mount and back-mount edge pulls for frameless modern kitchens. Compare Amerock BP36574, Goldenwarm, Ravinte, and Cosmas finger pulls.", ["Amerock BP36574 Edge Pull", "Goldenwarm Aluminum Edge Pull", "Ravinte Finger Tab 10-Pack", "Cosmas 9031BB Edge Pull"], null, false],
  ["best-recessed-flush-cabinet-pulls", "best recessed flush cabinet pulls", "Best Recessed Flush Pulls for Sliding & Pocket Doors", "Mortise-mount recessed cabinet pulls for sliding pantry doors, bifold closets, and tight galleys. Compare Amerock, Richelieu, Sugatsune, and Homdiy.", ["Sugatsune HH-N Recessed Pull", "Richelieu Modern Flush Pull", "Amerock Flush Pocket Pull", "Homdiy Matte Black Recessed"], null, false],
  ["best-solid-brass-cabinet-pulls", "best solid brass cabinet pulls", "Best Solid Brass Cabinet Pulls (Heavy Architectural)", "True solid machined brass pulls—never hollow tubes. Compare Top Knobs, Hickory Hardware, Goo-Ki Solid Brass, and Goldenwarm heavy solid brass lines.", ["Top Knobs Kinney Solid Brass", "Hickory Hardware Solid Brass Bar", "Goo-Ki Heavy Solid Brass Pull", "Goldenwarm Solid Brass Knurled"], null, false],
  ["best-304-stainless-steel-pulls", "best 304 stainless steel cabinet pulls", "Best 304 Stainless Steel Rust-Proof Cabinet Pulls", "Salt-air and humidity-resistant 304 stainless steel pulls for coastal homes and bathrooms. Compare Richelieu, Sugatsune, Probrico 304, and Ravinte.", ["Sugatsune 304 Stainless Handle", "Richelieu Marine-Grade Bar", "Ravinte 304 Stainless Euro", "Probrico 304 Brushed Nickel"], null, false],
  ["best-cabinet-pull-backplates", "best cabinet pull backplates", "Best Cabinet Pull Backplates & Hole-Cover Shields", "Hide old screw holes, gouges, and paint halos without repainting. Compare Cosmas, Amerock, Top Knobs, and Jeffrey Alexander beveled backplates.", ["Cosmas 3\" & 3-3/4\" Backplate", "Amerock BP36800 Backplate", "Top Knobs Channing Backplate", "Jeffrey Alexander Key Grande Plate"], null, false],
  ["best-drop-bail-dresser-pulls", "best drop bail dresser pulls", "Best Drop-Bail & Antique Dresser Drawer Pulls", "Chippendale, Hepplewhite, and brass drop-bail replacement pulls for heirloom dressers. Compare Amerock, Goo-Ki, Hickory Hardware, and D. Lawless.", ["Goo-Ki Antique Drop Bail", "Hickory Hardware Manor House Bail", "Amerock Traditional Bail Pull", "Liberty Antique Brass Bail"], null, false],
  ["best-ada-compliant-cabinet-pulls", "best ada compliant cabinet pulls", "Best ADA-Compliant D-Shape Loop Cabinet Pulls", "Ergonomic, no-pinch D-pulls ideal for arthritis and universal-design kitchens. Compare Amerock Stature, Hickory Hardware, Richelieu, and Sugatsune.", ["Sugatsune ADA Wire Pull", "Richelieu Ergonomic D-Pull", "Amerock Stature Loop Pull", "Hickory Hardware Studio D-Pull"], null, false],
  ["best-acrylic-lucite-cabinet-pulls", "best acrylic lucite cabinet pulls", "Best Acrylic & Lucite Cabinet Pulls with Brass Posts", "Crystal-clear Lucite bar pulls paired with brushed brass or satin nickel bases for vanities and glam closets. Compare Goldenwarm, Asidrama, and Laurey.", ["Goldenwarm Clear Acrylic 10-Pack", "Asidrama Lucite & Brass Pull", "Laurey Acrylic & Satin Nickel", "Amerock Esquire Hybrid Pull"], null, false],
  ["best-leather-strap-cabinet-pulls", "best leather strap cabinet pulls", "Best Leather Strap Cabinet & Dresser Handles", "Full-grain vegetable-tanned leather cabinet pulls with brass rivets for nurseries, IKEA hacks, and Japandi spaces. Compare Hide & Drink, Goo-Ki, and Ravinte.", ["Hide & Drink Leather Pulls", "Goo-Ki Saddle Leather Straps", "Ravinte Leather & Brass 10-Pack", "M4 Brass Chicago Screw Kits"], null, false],
  ["best-budget-30-pack-cabinet-pulls", "best 30 pack cabinet pulls under 50", "Best 30- & 50-Pack Cabinet Pulls Under $50", "Refresh an entire kitchen on a tight budget from one matched finish lot. Compare Ravinte 30-Pack, Cosmas 25-Pack, Probrico 30-Pack, and Homdiy.", ["Ravinte 30-Pack Square Bar", "Cosmas 25-Pack Euro Pull", "Probrico 30-Pack Stainless", "Homdiy 30-Pack Matte Black"], null, true],
  ["best-rustic-wrought-iron-pulls", "best rustic wrought iron cabinet pulls", "Best Rustic Wrought-Iron & Farmhouse Cabinet Pulls", "Hand-forged look black iron pulls for knotty alder, hickory, and cabin kitchens. Compare Hickory Hardware, Amerock Highland Ridge, and Franklin Brass.", ["Hickory Hardware Forge Pull", "Amerock Highland Ridge Iron", "Franklin Brass Hammered Pull", "Goo-Ki Matte Black Rustic"], null, false],
  ["best-arch-bow-cabinet-pulls", "best arch bow cabinet pulls", "Best Arch & Bow Cabinet Pulls for Transitional Homes", "Soft-curved arch pulls with zero sharp snagging corners for busy family kitchens. Compare Amerock Candler, Cosmas 4392, Ravinte Arch, and Liberty.", ["Amerock Candler Arch Pull", "Cosmas 4392 Arch Pull", "Ravinte Matte Black Arch", "Liberty Soft Arch Pull"], null, false],
  ["best-solid-copper-rose-gold-pulls", "best copper cabinet pulls", "Best Solid Copper & Rose-Gold Cabinet Pulls", "Warm brushed copper and living-finish rose-gold pulls for dark green and walnut cabinetry. Compare Hickory Hardware, Goldenwarm, and Top Knobs.", ["Hickory Hardware Satin Copper", "Goldenwarm Brushed Rose Gold", "Top Knobs Warm Copper Pull", "Amerock Brushed Bronze"], null, false],
  ["amerock-vs-hickory-hardware-pulls", "amerock vs hickory hardware pulls", "Amerock vs Hickory Hardware: Which Pulls Win?", "Head-to-head comparison of Amerock vs Hickory Hardware on base metallurgy, finish matching, price per pull, warranty, and top Amazon series.", ["Amerock Stature / Blackrock", "Hickory Hardware Skylark / Bolden", "Top Knobs Ashnden (Alt)", "Franklin Brass Barrington (Alt)"], null, false],
  ["ravinte-vs-goldenwarm-cabinet-pulls", "ravinte vs goldenwarm cabinet pulls", "Ravinte vs Goldenwarm: Best Budget Amazon Pulls?", "We compare Ravinte and Goldenwarm multi-packs on hollow vs solid construction, brushed brass tone consistency, screw quality, and price per piece.", ["Ravinte ST12 Square Bar", "Goldenwarm LSJ12GD Brushed Brass", "Asidrama Solid Zinc (Alt)", "Cosmas 305 (Alt)"], null, false],
  ["cosmas-vs-franklin-brass-pulls", "cosmas vs franklin brass cabinet pulls", "Cosmas vs Franklin Brass: Value & Durability Test", "Contractor-priced Cosmas vs heritage Franklin Brass. Compare weight, coating durability, adjustable hole-center options, and bulk kitchen savings.", ["Cosmas 305 / 4392 Series", "Franklin Brass Simple Bar", "Franklin Brass Adjusta-Pull", "Amerock Allison Value (Alt)"], null, false],
  ["asidrama-vs-ravinte-cabinet-pulls", "asidrama vs ravinte cabinet pulls", "Asidrama vs Ravinte: Solid Zinc vs Hollow Bar Pulls", "Is upgrading from Ravinte hollow stainless bars to Asidrama solid zinc pulls worth the extra $1.20 per handle? Full weight and finish breakdown.", ["Asidrama Solid Zinc 10-Pack", "Ravinte Euro Bar 30-Pack", "Goldenwarm Solid Zinc (Alt)", "Amerock Blackrock (Alt)"], null, false],
  ["amerock-stature-vs-blackrock-review", "amerock stature vs blackrock", "Amerock Stature vs Blackrock Collection Review", "Compare Amerock's two top-selling transitional pull lines side by side: projection depth, Golden Champagne finish, weight, and Shaker door fit.", ["Amerock Stature Collection", "Amerock Blackrock Collection", "Amerock Candler (Alt)", "Hickory Hardware Skylark (Alt)"], null, false],
  ["amerock-monument-vs-top-knobs", "amerock monument vs top knobs", "Amerock Monument vs Top Knobs Ashnden Compared", "Can Amerock Monument deliver 90% of Top Knobs Ashnden's designer brass look at half the price? Exact specs, finish warmth, and weight compared.", ["Amerock Monument Pull", "Top Knobs Ashnden Pull", "Hickory Hardware Bolden (Alt)", "Jeffrey Alexander Sutton (Alt)"], null, false],
  ["franklin-brass-adjusta-pull-review", "franklin brass adjusta pull review", "Franklin Brass Adjusta-Pull Review & Alternatives", "Hands-on spec review of the Franklin Brass Adjusta-Pull for replacing weird vintage holes without drilling—plus the 3 best sliding-post alternatives.", ["Franklin Brass Adjusta-Pull", "Liberty Adjustable Pull", "Cosmas Hole-Cover Backplate", "Amerock Retrofit Pull"], null, false],
  ["richelieu-vs-amerock-cabinet-pulls", "richelieu vs amerock cabinet pulls", "Richelieu vs Amerock Cabinet Hardware Compared", "Cabinetmaker-favorite Richelieu vs retail-king Amerock. Compare architectural styles, finish variety, Amazon availability, and full-kitchen pricing.", ["Richelieu Contemporary Bar", "Amerock Stature / Monument", "Hickory Hardware Studio (Alt)", "Top Knobs Kinney (Alt)"], null, false],
];

const C1_INFO = [
  ["how-to-measure-cabinet-pull-holes", "how to measure cabinet pull holes", "How to Measure Cabinet Pull Holes Center-to-Center", "Learn the exact center-to-center (CC) method to measure existing cabinet pull holes in inches and millimeters—avoiding costly overall-length mistakes.", ["Digital Caliper / Tape Measure", "Amerock 5\" (128mm) Pull"], null, true],
  ["metric-vs-imperial-pull-spacing-chart", "metric vs imperial cabinet pull chart", "Metric vs Imperial Cabinet Pull Hole Spacing Chart", "Complete conversion chart from 64mm to 305mm. See why 3\" (76mm) drops straight in, while 4\" (101.6mm) and 3-3/4\" (96mm) never fit each other.", ["Franklin Brass Adjusta-Pull"], null, true],
  ["one-third-cabinet-pull-rule-guide", "cabinet pull 1/3 rule guide", "The 1/3 Cabinet Pull Rule: Drawer Sizing Math", "Apply the interior designer 1/3 proportion rule to match pull length to 12\"–42\" drawers, plus when to break it for sleek modern kitchens.", ["Asidrama 5\"–10\" Pull Suite"], null, true],
  ["one-vs-two-pulls-wide-drawers", "one pull vs two pulls wide drawer", "One Pull vs Two Pulls on 30- and 36-Inch Drawers", "Should you install one oversized 10\"–12\" pull or two 5\" pulls on wide pot drawers? Ergonomics, drawer-racking physics, and visual balance.", ["Amerock 10\" & 5\" Pulls"], null, false],
  ["cabinet-pull-projection-knuckle-clearance", "cabinet pull projection clearance", "Cabinet Pull Projection & Knuckle Clearance Guide", "How much finger clearance (1\" to 1-1/2\") prevents pinched knuckles—and how projection affects tight corner L-shaped kitchen drawers.", ["Hickory Hardware Skylark Pull"], null, false],
  ["replace-vintage-3-1-2-4-1-2-pulls", "replace 3-1/2 inch cabinet pulls", "How to Replace 3-1/2\" or 4-1/2\" Vintage Pulls", "Three proven ways to swap discontinued mid-century 3-1/2\" and 4-1/2\" pulls using adjustable posts, backplates, or invisible dowel-and-fill.", ["Franklin Brass Adjusta-Pull", "Cosmas Backplates"], null, false],
  ["when-to-use-cabinet-pull-backplates", "when to use cabinet pull backplates", "When to Use Cabinet Pull Backplates & Escutcheons", "Stop paint halos, stripped bores, and mismatched holes from ruining stained oak cabinets. Learn how to size backplates properly behind pulls.", ["Cosmas Escutcheon Backplates"], null, false],
  ["appliance-pull-sizing-mounting-guide", "appliance pull sizing guide", "Appliance Pull Sizing for Panel-Ready Fridges", "How to size 12\" to 18\" appliance pulls for integrated refrigerators and dishwashers, plus 1/4-20 through-bolt depth and gasket-suction math.", ["Amerock Monument 12\" Pull"], null, false],
  ["edge-finger-pull-door-clearance-rules", "edge pull door clearance", "Edge & Finger Pull Clearance on Frameless Doors", "Top-mount edge pulls add 1.5–2mm of metal thickness. Check your 1/8\" cabinet reveal gap before ordering to prevent doors from rubbing.", ["Amerock BP36574 Edge Pull"], null, false],
  ["cup-bin-pull-ergonomics-mounting", "cup pull installation guide", "Cup Pull Orientation, Grip & Rear-Post Mounting", "Learn why recessed-screw cup pulls differ from front-screw bin pulls, ideal lip depth, and how to stop wet hands from catching drawer faces.", ["Amerock Highland Ridge Cup Pull"], null, false],
  ["recessed-flush-pull-mortise-depth", "recessed pull mortise depth", "Recessed Flush Pull Mortise Depth & Routing Guide", "Exact router mortise depth and clearance specs for installing flush pocket pulls inside 3/4\" sliding pantry and bifold cabinet doors.", ["Sugatsune Recessed Pull"], null, false],
  ["solid-brass-vs-zinc-vs-hollow-steel", "solid brass vs zinc cabinet pulls", "Solid Brass vs Zinc vs Hollow Stainless Pulls", "Compare weight, thread-stripping strength, corrosion resistance, and cost per pull across solid brass, die-cast Zamak zinc, and hollow steel.", ["Asidrama Solid Zinc", "Top Knobs Solid Brass"], null, false],
  ["stop-corner-drawers-hitting-pulls", "corner drawer hitting cabinet pull", "Stop Corner Kitchen Drawers From Hitting Pulls", "Fix L-shaped corner drawer collisions using low-projection cup pulls, edge tabs, filler strips, and exact 90-degree swing geometry checks.", ["Amerock BP36574 Edge Pull"], null, false],
  ["knobs-to-pulls-hole-conversion", "replace cabinet knobs with pulls", "Replacing Single Knobs With Two-Hole Pulls", "Can you reuse the existing single knob hole when upgrading to a two-hole bar pull? Step-by-step centering math and dowel-plugging workflow.", ["Kreg KHI-PULL-PRO Jig"], null, false],
  ["pulls-to-knobs-door-conversion", "replace two hole pulls with knobs", "Converting Two-Hole Cabinet Pulls Back to Knobs", "How to cleanly switch vertical two-hole door pulls back to single-hole knobs on painted Shaker and stained wood doors without visible scars.", ["Cosmas Knob Backplates"], null, false],
  ["bar-pull-overhang-ears-pocket-snag", "bar pull overhang pocket snag", "Why T-Bar Pull Overhang Snags Pockets & Aprons", "Compare open-ended Euro bar pulls vs closed-foot arch and square pulls in narrow galley kitchens—and how to measure overhang 'ears'.", ["Amerock Stature Closed-Foot Pull"], null, false],
  ["drop-bail-pull-spacing-dressers", "drop bail pull sizing dressers", "Drop-Bail Pull Spacing & Sizing on Antique Dressers", "Measure curved antique drawer fronts, pick matching brass rosette backplates, and tighten loose threaded posts on vintage dressers.", ["Goo-Ki Antique Drop Bail"], null, false],
  ["fix-loose-spinning-t-bar-knobs", "fix spinning cabinet t-bar knobs", "How to Stop Single-Post T-Bar Knobs From Spinning", "Permanent fixes for crooked, spinning T-bar knobs and square knobs using serrated lock washers, anti-rotation spurs, and blue threadlocker.", ["M4 / #8-32 Star Lock Washers"], null, false],
  ["ada-cabinet-pull-height-guidelines", "ada cabinet pull requirements", "ADA Cabinet Pull Height, Clearance & Grip Rules", "Understand ADA and universal-design reach ranges (15\"–48\"), 5-lb pull-force limits, and closed-fist D-loop clearances for accessible kitchens.", ["Sugatsune ADA Wire Pull"], null, false],
  ["8-32-vs-m4-cabinet-screw-threads", "8-32 vs m4 cabinet screws", "#8-32 UNC vs M4 Metric Cabinet Screws Explained", "Why US cabinet hardware uses #8-32 UNC while IKEA and European pulls use M4 × 0.7—and how to identify your thread pitch before stripping posts.", ["#8-32 & M4 Screw Kit"], null, true],
  ["exact-cabinet-screw-length-chart", "cabinet hardware screw length chart", "Cabinet Screw Length Chart: Doors vs Drawer Boxes", "Stop coming up short on double-front drawers. Use our simple wood-thickness formula for 1\", 1-1/4\", 1-1/2\", and 1-3/4\" cabinet machine screws.", ["#8-32 Breakaway Screw Kit"], null, false],
  ["how-to-cut-breakaway-cabinet-screws", "how to cut breakaway cabinet screws", "How to Cut Breakaway Cabinet Screws Without Burrs", "Shear segmented #8-32 and M4 break-off screws cleanly using threaded cutter holes so you never damage brass or zinc pull threads.", ["Klein Tools 1010 Screw Cutter"], null, false],
  ["truss-head-screws-oversized-holes", "cabinet screw hole too big fix", "Fixing Oversized Cabinet Screw Holes With Washers", "When old 1/4\" cabinet bores swallow standard #8-32 screw heads, use wide truss-head screws, finish washers, or glued dowel plugs.", ["#8-32 Truss-Head Screw Kit"], null, false],
  ["test-amazon-bulk-pulls-before-drilling", "how to check cabinet pull quality", "Audit Amazon Bulk Pulls Before Drilling 40 Doors", "Run this 5-minute batch inspection for hole-center variance, hollow tube flex, burr threads, and dye-lot shade matching before you drill.", ["Ravinte 30-Pack", "Asidrama 10-Pack"], null, false],
  ["overall-length-vs-center-to-center", "overall length vs center to center", "Overall Length vs Center-to-Center Pull Specs", "Decode confusing Amazon product titles so you never confuse 5\" overall length with 5\" (128mm) center-to-center screw hole spacing.", ["Amerock 128mm Stature"], null, false],
];

const C2_TRANS = [
  ["best-solid-brass-mushroom-knobs", "best solid brass mushroom knobs", "Best Solid Brass Mushroom & Round Cabinet Knobs", "Timeless 1-1/4\" and 1-1/2\" solid brass and heavy zinc mushroom knobs. Compare Goldenwarm, Hickory Hardware, Amerock, and Top Knobs.", ["Goldenwarm Brushed Brass Knobs", "Hickory Hardware Studio Knob", "Amerock Allison Mushroom Knob", "Top Knobs Kinney Round Knob", "Cosmas 5365BB Knob"], "Soft-focus architectural detail of a turned solid brushed brass 1-1/4-inch mushroom knob mounted on a deep navy blue painted Shaker cabinet door with warm brass reflection", true],
  ["best-champagne-bronze-hardware-sets", "best champagne bronze cabinet hardware", "Best Champagne Bronze Hardware (Delta Faucet Match)", "Find the exact warm champagne bronze pulls and knobs that match Delta Trinsic and Brizo faucets. Compare Amerock Golden Champagne, Franklin Brass, and Asidrama.", ["Amerock Golden Champagne Suite", "Franklin Brass Champagne Bronze", "Asidrama Brushed Brass 10-Pack", "Hickory Hardware Elusive Golden", "Goldenwarm Champagne Pulls"], "Clean 45-degree kitchen countertop photograph comparing a warm champagne bronze cabinet pull mounted on cream cabinetry next to a matching champagne bronze kitchen faucet", true],
  ["best-matte-black-hardware-multi-packs", "best matte black cabinet hardware sets", "Best Matte Black Cabinet Pulls & Knobs Multi-Packs", "Coordinated matte black pull and knob packs for whole-kitchen upgrades without sheen mismatch. Compare Ravinte, Asidrama, Cosmas, Probrico, and Amerock.", ["Ravinte Matte Black 30-Pack", "Asidrama Matte Black 10-Pack", "Cosmas 305FB 25-Pack", "Amerock Blackrock Flat Black", "Probrico Matte Black Combo"], "Wide bright interior editorial view of sleek matte black cabinet pulls and matching round knobs across a modern white kitchen island with pale oak flooring", true],
  ["best-knurled-industrial-pulls-knobs", "best knurled cabinet pulls and knobs", "Best Knurled Industrial Bar Pulls & T-Knobs", "Diamond-cut knurled brass and black cabinet handles for tactile grip and luxury loft style. Compare Hickory Hardware, Goldenwarm, Asidrama, and Goo-Ki.", ["Hickory Hardware Bolden Knurled", "Goldenwarm Knurled T-Bar", "Asidrama Knurled 128mm Pull", "Goo-Ki Diamond Knurled Brass", "Top Knobs Mercer Knurled"], "85mm crisp macro studio photograph showcasing fine diamond-knurled satin brass and matte black bar pull texture against dark charcoal matte cabinetry", true],
  ["best-square-geometric-cabinet-knobs", "best square cabinet knobs", "Best Square & Geometric Modern Cabinet Knobs", "Crisp square knobs with beveled edges and anti-rotation options for contemporary kitchens. Compare Amerock Blackrock, Goldenwarm, Cosmas, and Ravinte.", ["Amerock Blackrock Square Knob", "Goldenwarm Square Brass 10-Pack", "Cosmas 9031 Square Knob", "Ravinte Matte Black Square"], null, false],
  ["best-crystal-glass-cabinet-knobs", "best crystal glass cabinet knobs", "Best Crystal & Cut-Glass Cabinet Knobs Compared", "Sparkling K9 crystal and fluted glass knobs with sturdy brass or chrome bases for vanities and closets. Compare Laurey, Amerock, and Goldenwarm.", ["Laurey Clear Crystal Knob", "Amerock Allison Glass Knob", "Goldenwarm Octagon Crystal 10-Pack", "Franklin Brass Fluted Glass"], null, false],
  ["best-ceramic-porcelain-cabinet-knobs", "best white porcelain cabinet knobs", "Best Ceramic & White Porcelain Farmhouse Knobs", "Glazed milk-white porcelain and vintage ceramic knobs for cottage kitchens and dressers. Compare Amerock, Franklin Brass, Hickory Hardware, and Cosmas.", ["Franklin Brass Porcelain Knob", "Amerock White Ceramic Knob", "Hickory Hardware Vintage Porcelain", "Cosmas 161PW Ceramic"], null, false],
  ["best-knurled-t-bar-cylinder-knobs", "best t-bar cabinet knobs", "Best T-Bar & Cylinder Cabinet Knobs on Amazon", "Minimalist 2-inch T-bar pulls and knurled cylinder knobs for modern slab and Shaker doors. Compare Goldenwarm, Ravinte, Asidrama, and Homdiy.", ["Goldenwarm LSJ12GD T-Bar", "Ravinte 2\" T-Bar 30-Pack", "Asidrama Solid T-Bar 10-Pack", "Homdiy Matte Black T-Bar"], null, false],
  ["best-oversized-cabinet-knobs", "best oversized cabinet knobs", "Best Oversized 1-1/2\" & 1-3/4\" Statement Knobs", "Bold oversized knobs for tall 42\" uppers, pantry doors, and dressers. Compare Top Knobs, Hickory Hardware, Amerock Stature, and Jeffrey Alexander.", ["Top Knobs 1-1/2\" Knob", "Amerock Stature 1-1/2\" Knob", "Hickory Hardware 1-3/4\" Knob", "Jeffrey Alexander Sutton 1-1/2\""], null, false],
  ["best-knob-backplates-rosettes", "best cabinet knob backplates", "Best Cabinet Knob Backplates & Rosette Shields", "Decorative square, oval, and diamond knob backplates that protect painted wood from fingernail scratches and hide worn holes.", ["Cosmas Knob Backplates", "Amerock Rosette Backplate", "Top Knobs Mercer Backplate", "Goo-Ki Oval Brass Backplate"], null, false],
  ["best-unlacquered-brass-hardware", "best unlacquered brass cabinet hardware", "Best Unlacquered Living-Finish Brass Hardware", "Authentic raw solid brass knobs and pulls that develop a rich organic patina over time. Compare Rejuvenation alternatives, Goo-Ki, and Top Knobs.", ["Goo-Ki Unlacquered Solid Brass", "Hickory Hardware Natural Brass", "Top Knobs Honey Bronze (Alt)", "Amerock Golden Champagne (Alt)"], null, false],
  ["best-cabinet-latches-icebox-catches", "best vintage cabinet latches", "Best Cabinet Latches & Vintage Icebox Catches", "Spring-loaded turn latches and Hoosier icebox catches for inset farmhouse and butler's pantry doors. Compare Amerock, Hickory Hardware, and Goo-Ki.", ["Amerock Cupboard Latch", "Goo-Ki Vintage Brass Latch", "Hickory Hardware Icebox Catch", "Rok Hardware Oval Turn"], null, false],
  ["best-magnetic-roller-door-catches", "best magnetic cabinet door catches", "Best Magnetic & Roller Cabinet Door Catches", "Keep warped or sagging cabinet doors firmly closed with high-pull neodymium magnets and double-roller catches. Compare Jiayi, Rok, and Amerock.", ["Jiayi Ultra-Thin Magnetic Catch", "Jiayi 40-lb Heavy Magnet", "Amerock Double Roller Catch", "Rok Hardware Nylon Roller"], null, false],
  ["best-push-to-open-tip-on-latches", "best push to open cabinet latches", "Best Push-to-Open Magnetic Cabinet Tip-On Latches", "Create sleek handleless cabinets with spring-loaded push latches. Compare Blum TIP-ON 956A, Jiayi Dual Magnetic, and Rok Hardware push catches.", ["Blum TIP-ON 956A Long", "Jiayi Dual Push-to-Open", "Rok Hardware Touch Latch", "Richelieu Magnetic Push"], null, false],
  ["best-brushed-satin-nickel-hardware", "best satin nickel cabinet pulls", "Best Brushed Satin Nickel Cabinet Pulls & Knobs", "Timeless fingerprint-resistant satin nickel hardware for traditional and transitional kitchens. Compare Amerock, Cosmas, Franklin Brass, and Ravinte.", ["Amerock Satin Nickel Stature", "Cosmas 305SN 25-Pack", "Franklin Brass Satin Nickel", "Ravinte Brushed Nickel 30-Pack"], null, false],
  ["best-oil-rubbed-bronze-hardware", "best oil rubbed bronze cabinet hardware", "Best Oil-Rubbed Bronze Hardware for Kitchens", "Rich dark bronze pulls and knobs with subtle copper highlights for warm wood and cream cabinetry. Compare Amerock, Cosmas, and Franklin Brass.", ["Amerock Highland Ridge ORB", "Cosmas 4392ORB 25-Pack", "Franklin Brass Barrington ORB", "Hickory Hardware Windover ORB"], null, false],
  ["best-polished-chrome-nickel-vanity", "best polished nickel bathroom hardware", "Best Polished Chrome & Nickel Vanity Hardware", "Mirror-bright chrome and warm polished nickel knobs and pulls engineered to resist steam and water spots in bathrooms.", ["Amerock Polished Nickel", "Top Knobs Polished Chrome", "Hickory Hardware Chrome", "Goldenwarm Polished Chrome"], null, false],
  ["best-antique-brass-oak-walnut", "best antique brass pulls for oak", "Best Antique Brass Hardware for Oak & Walnut", "Warm muted antique and aged brass pulls that complement natural white oak, honey oak, and walnut without clashing with orange undertones.", ["Goo-Ki Antique Brass Pulls", "Amerock Burnished Brass", "Hickory Hardware Vintage Bronze", "Franklin Brass Aged Brass"], null, false],
  ["best-hardware-white-shaker-kitchens", "best hardware for white shaker cabinets", "Best Hardware Sets for White Shaker Kitchens", "Curated real-brand hardware suites—Champagne Bronze, Matte Black, Satin Nickel, and Aged Brass—matched specifically to white Shaker cabinetry.", ["Amerock Golden Champagne", "Ravinte Matte Black 30-Pack", "Asidrama Brushed Brass", "Cosmas Satin Nickel"], null, true],
  ["best-brass-hardware-navy-sage-cabinets", "best brass hardware navy sage cabinets", "Best Brass Hardware for Navy & Sage Green Cabinets", "Warm gold and brushed brass pulls that pop against Hale Navy, Sherwin-Williams Naval, and sage green painted kitchen islands.", ["Amerock Golden Champagne", "Goldenwarm Brushed Brass", "Asidrama Satin Brass", "Hickory Hardware Elusive Golden"], null, false],
  ["best-ikea-sektion-pax-hardware", "best replacement pulls for ikea sektion", "Best Replacement Hardware for IKEA SEKTION & PAX", "Upgrade IKEA SEKTION, PAX, and HEMNES doors using metric M4-compatible 128mm and 160mm pulls and knobs without enlarging 5mm bores.", ["Asidrama 128mm/160mm", "Goldenwarm Brushed Brass", "Amerock 128mm Pulls", "M4 × 25mm/40mm Screw Pack"], null, false],
  ["best-moisture-resistant-vanity-hardware", "best bathroom vanity cabinet hardware", "Best Moisture-Resistant Bathroom Vanity Hardware", "Non-pitting solid brass, 304 stainless, and PVD-coated zinc pulls and knobs built for humid master baths and kids' vanities.", ["Sugatsune 304 Stainless", "Amerock PVD Satin Nickel", "Goldenwarm Solid Brass", "Hickory Hardware Chrome"], null, false],
  ["best-bifold-closet-door-knobs", "best bifold closet door knobs", "Best Bi-Fold Closet Door Knobs & Wardrobe Pulls", "Easy-grip oversized wood, brass, and matte black knobs paired with wide flange backplates for heavy louvered and hollow-core bifold doors.", ["Amerock 1-3/4\" Bifold Knob", "Prime-Line N 6794 Knob", "Goldenwarm 1-1/2\" Knob", "Cosmas Matte Black Knob"], null, false],
  ["best-mid-century-wood-cone-knobs", "best mid century modern cabinet knobs", "Best Mid-Century Modern Cone & Wood Cabinet Knobs", "Tapered walnut, oak, and spun-brass cone knobs for vintage credenzas, teak dressers, and MCM kitchen remodels.", ["Hickory Hardware Mid-Century", "Amerock Stature Cone Knob", "Goo-Ki Walnut & Brass Knob", "Goldenwarm Tapered Gold Knob"], null, false],
  ["amerock-vs-franklin-brass-champagne", "amerock golden champagne vs franklin brass", "Amerock Golden Champagne vs Franklin Brass Bronze", "Side-by-side color-temperature comparison against Delta Champagne Bronze faucets: which finish matches closer under 3000K kitchen LEDs?", ["Amerock Golden Champagne (BBZ)", "Franklin Brass Champagne Bronze", "Hickory Elusive Golden (Alt)", "Asidrama Brushed Brass (Alt)"], null, false],
  ["goo-ki-vs-hickory-hardware-brass", "goo-ki vs hickory hardware", "Goo-Ki vs Hickory Hardware: Antique Brass Review", "Compare Amazon-favorite Goo-Ki vintage antique brass pulls against heritage Hickory Hardware on weight, finish depth, and per-piece value.", ["Goo-Ki Antique Brass 6-Pack", "Hickory Hardware Vintage Bronze", "Amerock Burnished Brass (Alt)", "Cosmas Weathered Nickel (Alt)"], null, false],
  ["laurey-vs-amerock-cabinet-knobs", "laurey vs amerock cabinet knobs", "Laurey vs Amerock Designer Cabinet Knobs Compared", "Head-to-head review of Laurey crystal and metal knobs vs Amerock's core collections on weight, finish warranty, and Amazon pricing.", ["Laurey Modern Standards Knob", "Amerock Blackrock Knob", "Top Knobs Kinney (Alt)", "Goldenwarm Solid Brass (Alt)"], null, false],
  ["probrico-vs-homdiy-matte-black-packs", "probrico vs homdiy cabinet pulls", "Probrico vs Homdiy: Ultra-Budget Black Multi-Packs", "Which sub-$1.50 matte black Amazon pull pack holds up better without chipping? Compare Probrico and Homdiy against Ravinte.", ["Probrico Matte Black 30-Pack", "Homdiy Matte Black 30-Pack", "Ravinte 30-Pack (Alt)", "Cosmas 25-Pack (Alt)"], null, false],
  ["jeffrey-alexander-vs-top-knobs", "jeffrey alexander vs top knobs", "Jeffrey Alexander vs Top Knobs on Amazon", "Compare two cabinet-showroom favorites available online: Jeffrey Alexander (Hardware Resources) vs Top Knobs on price, solid weight, and finish.", ["Jeffrey Alexander Key Grande", "Top Knobs Ashnden", "Amerock Monument (Alt)", "Hickory Hardware Skylark (Alt)"], null, false],
];

const C2_INFO = [
  ["knobs-on-doors-pulls-on-drawers-rule", "knobs on doors pulls on drawers", "Knobs on Doors, Pulls on Drawers, or All Pulls?", "Weigh ergonomics, cost, and resale appeal across the three classic US kitchen hardware layouts—plus when all-pulls wins for aging-in-place.", ["Amerock Stature Suite"], null, true],
  ["how-to-mix-kitchen-hardware-finishes", "how to mix cabinet hardware finishes", "How to Mix Cabinet Hardware Finishes Cleanly", "Pair matte black pulls with a brass faucet or nickel appliances using the 70/20/10 finish-balance rule without creating visual clutter.", ["Amerock Golden Champagne", "Ravinte Matte Black"], null, true],
  ["champagne-bronze-finish-match-guide", "champagne bronze cabinet pull match", "Matching Champagne Bronze Across Faucets & Pulls", "Exact cross-brand undertone matrix comparing Delta Champagne Bronze, Brizo Luxe Gold, Kohler Vibrant Brushed Moderne Brass, and Amerock.", ["Amerock Golden Champagne"], null, true],
  ["satin-nickel-vs-stainless-vs-chrome", "satin nickel vs brushed nickel pulls", "Satin Nickel vs Brushed Stainless vs Polished Nickel", "Understand warm vs cool metallic undertones, fingerprint hiding, and scratch visibility before pairing pulls with stainless appliances.", ["Amerock Satin Nickel"], null, false],
  ["unlacquered-vs-lacquered-pvd-brass", "unlacquered brass vs pvd brass", "Unlacquered Living Brass vs PVD Lacquered Brass", "Compare oxidation timelines, kitchen grease reaction, and maintenance between living raw brass and modern PVD-coated satin brass.", ["Goo-Ki Solid Brass", "Amerock PVD Brass"], null, false],
  ["oil-rubbed-bronze-vs-matte-black", "oil rubbed bronze vs matte black", "Oil-Rubbed Bronze vs Matte Black Wear Patterns", "See how living copper-highlight ORB finishes evolve on high-touch trash and dishwasher doors compared to powder-coated matte black.", ["Amerock Highland Ridge ORB"], null, false],
  ["coastal-bathroom-hardware-corrosion", "rust proof cabinet hardware coastal", "Preventing Pitting on Coastal & Bath Hardware", "Why cheap 201 stainless and thin plated zinc pit near salt air and steam showers—and which metallurgy (304/316 & solid brass) lasts.", ["Sugatsune 304 Stainless"], null, false],
  ["hardware-pairing-white-shaker-cabinets", "white shaker cabinet hardware guide", "Hardware Pairing Guide for White Shaker Cabinets", "Match warm alabaster whites vs crisp cool bright whites (Simply White, Chantilly Lace, Alabaster) to the right pull undertone.", ["Amerock Golden Champagne", "Ravinte Matte Black"], null, false],
  ["hardware-pairing-white-oak-walnut", "white oak cabinet hardware guide", "Best Hardware Finishes for White Oak & Walnut", "Avoid yellow-on-yellow clashes on rift-sawn white oak and bring warmth to dark American walnut using contrast-calibrated finishes.", ["Goo-Ki Antique Brass"], null, false],
  ["hardware-pairing-navy-sage-charcoal", "navy blue cabinet hardware guide", "Hardware Finishes for Navy, Sage & Charcoal Islands", "Balance bold painted kitchen islands with unlacquered brass, satin nickel, or matte black without over-contrasting adjacent white uppers.", ["Goldenwarm Brushed Brass"], null, false],
  ["ikea-sektion-pax-hardware-specs", "ikea sektion cabinet hardware guide", "IKEA SEKTION & PAX Hardware & M4 Screw Guide", "Navigate IKEA's 5/8\"–3/4\" particleboard doors, 5mm pre-drilled holes, metric M4 screw lengths, and aftermarket 128mm/160mm pull upgrades.", ["Asidrama 128mm Pulls", "M4 Screw Kit"], null, false],
  ["bathroom-vanity-hardware-sizing-rules", "bathroom vanity hardware placement", "Bathroom Vanity Hardware Sizing & Placement Rules", "Scale knobs and pulls for narrow 24\" powder-room vanities vs 60\"–72\" double vanities with tip-out sink trays and side drawers.", ["Goldenwarm 1-1/4\" Knobs"], null, false],
  ["bifold-closet-door-knob-placement", "where to put knob on bifold door", "Where to Place a Knob on a Bi-Fold Closet Door", "Center of the lead panel vs edge of the pivot panel? Use simple folding-door leverage physics so heavy bifold doors glide open smoothly.", ["Prime-Line Bifold Knob"], null, false],
  ["clean-degrease-matte-black-brass-pulls", "how to clean brass cabinet pulls", "How to Clean Matte Black, Brass & Knurled Pulls", "Remove sticky cooking grease from knurled grooves and matte black powder-coat without stripping clear lacquer using vinegar or ammonia.", ["Soft Brass Detail Brush"], null, false],
  ["restore-tarnished-vintage-brass-pulls", "restore vintage brass cabinet pulls", "How to Strip & Restore Vintage Solid Brass Pulls", "Test solid brass vs plated steel with a magnet, then safely strip yellowed 1970s lacquer and polish heirloom pulls back to a satin glow.", ["Bar Keepers Friend / Brass Polish"], null, false],
  ["paint-old-pulls-vs-buy-multipack", "spray paint cabinet pulls vs buy new", "Spray-Painting Old Pulls vs Buying a Bulk Pack", "Compare real material cost (degreaser, etching primer, enamel, clear coat), prep hours, and 2-year chip resistance against a $38 multi-pack.", ["Ravinte 30-Pack Pulls"], null, false],
  ["childproofing-cabinet-pulls-knobs", "childproof cabinet pulls guide", "Childproofing Cabinet Pulls Without Damaging Wood", "Compare hidden magnetic locks, sliding U-locks, and low-snag rounded-edge pulls on painted Shaker doors and heavy pot drawers.", ["Magnetic Child Safety Locks"], null, false],
  ["crystal-ceramic-knob-torque-rules", "install crystal cabinet knobs safely", "Installing Crystal & Ceramic Knobs Without Cracking", "Prevent hairline fractures and sheared center spindles on glass and porcelain knobs using plastic buffer washers and hand-tight torque.", ["Laurey Crystal Knobs"], null, false],
  ["vintage-icebox-latch-stile-width", "icebox latch installation guide", "Vintage Icebox Latches & Cremone Bolt Stile Rules", "Check minimum 2-1/4\" Shaker stile width, flush vs offset strike-plate shimming, and inset-door alignment before drilling latch screws.", ["Amerock Cupboard Latch"], null, false],
  ["magnetic-vs-roller-vs-ball-catches", "magnetic vs roller cabinet catch", "Magnetic vs Double-Roller vs Ball Catches Compared", "Compare holding force (4 lb to 40 lb), closing noise, and longevity on warped tall pantry doors and antique furniture.", ["Jiayi Heavy Magnetic Catch"], null, false],
  ["push-to-open-handleless-pros-cons", "push to open cabinets pros cons", "Push-to-Open Handleless Cabinets: Real Trade-Offs", "Understand fingerprint smudges, mandatory 2.5–3mm spring gap, and unsprung hinge requirements before going handleless in a busy kitchen.", ["Blum TIP-ON 956A"], null, false],
  ["hardware-finish-dye-lot-consistency", "cabinet hardware finish lot mismatch", "Why Finish Lots Vary (The +10% Spare Order Rule)", "Electroplated brass and champagne bronze shift slightly between factory batches. Learn how to inspect and order extras from one single lot.", ["Amerock Stature Suite"], null, true],
  ["honey-oak-cabinet-hardware-update", "best hardware for honey oak cabinets", "Updating 1990s Honey Oak Cabinets With Hardware", "Neutralize warm orange-amber honey oak tones without painting a single door using calibrated matte black, oiled bronze, and muted nickel.", ["Cosmas 305FB Matte Black"], null, false],
];

const C3_TRANS = [
  ["best-half-inch-overlay-face-frame-hinges", "best 1/2 inch overlay cabinet hinges", "Best 1/2-Inch Overlay Face-Frame Soft-Close Hinges", "Stop slamming kitchen doors on US face-frame cabinets. Compare Blum Compact 38N, Grass TEC 864, Ravinte 1/2\" overlay, and Rok Hardware hinges.", ["Blum Compact BLUMOTION 38N355B.08", "Grass TEC 864 1/2\" Overlay", "Ravinte 1/2\" Overlay 20-Pack", "Rok Hardware 1/2\" Soft-Close", "Berta 1/2\" Face-Frame Hinge"], "Crisp interior carpentry close-up of a nickel-plated Blum-style 1/2-inch overlay compact concealed soft-close hinge mounted on a solid maple face-frame cabinet door", true],
  ["best-full-overlay-35mm-euro-hinges", "best full overlay 35mm euro hinges", "Best Full-Overlay 35mm European Concealed Hinges", "Top snap-on concealed soft-close hinges for frameless Euro cabinets. Compare Blum CLIP top BLUMOTION 71B3550, Salice Silentia+, and Ravinte.", ["Blum CLIP top BLUMOTION 71B3550", "Salice Silentia+ 110° Full Overlay", "Grass Tiomos 110° Soft-Close", "Ravinte 35mm Frameless 20-Pack", "Berta Full-Overlay Clip-On"], "Clean side-profile photograph of a sleek brushed steel 35mm clip-on European concealed hinge installed inside a modern frameless matte-white kitchen cabinet box", true],
  ["blum-compact-38n-vs-39c-comparison", "blum compact 38n vs 39c", "Blum Compact 38N vs 39C BLUMOTION Hinge Comparison", "Don't confuse Blum's two bestselling face-frame hinges. Compare overlay range (1/2\"–3/4\" vs 1\"–1-9/16\"), cup depth, and 3-way cam adjustments.", ["Blum Compact 38N (38N355B)", "Blum Compact 39C (39C355B)", "Grass TEC 864 (Alt)", "Blum Angle Clip 70T3553 (Alt)"], "Overhead studio flat-lay comparison of two distinct nickel-plated concealed compact cabinet hinges arranged neatly on a light birch workbench with brass calipers", true],
  ["best-3-4-and-1-1-4-overlay-hinges", "best 1-1/4 inch overlay cabinet hinges", "Best 3/4\" & 1-1/4\" Wide-Overlay Face-Frame Hinges", "Full-coverage face-frame hinges that hide 1-1/4\" to 1-3/8\" of the stile. Compare Blum Compact 39C, Grass TEC 864, Rok, and Berta.", ["Blum Compact 39C 1-1/4\"", "Grass TEC 864 1-1/4\" Overlay", "Rok Hardware 1-1/4\" Soft-Close", "Berta 1-1/4\" Face-Frame"], null, false],
  ["best-half-overlay-concealed-hinges", "best half overlay cabinet hinges", "Best Half-Overlay Hinges for Shared Partitions", "Cranked-arm concealed hinges for dual doors sharing a single 3/4\" frameless center divider. Compare Blum 71B3650, Salice, and Grass.", ["Blum CLIP top 71B3650", "Salice Silentia+ Half Overlay", "Grass Tiomos 9.5mm Crank", "Berta Half-Overlay 35mm"], null, false],
  ["best-inset-concealed-soft-close-hinges", "best inset concealed cabinet hinges", "Best Inset Concealed Soft-Close Cabinet Hinges", "Flush inset doors require heavy 18mm-cranked arms and precise reveal adjustment. Compare Blum 71B3750, Salice Silentia+ Inset, and Berta.", ["Blum CLIP top 71B3750 Inset", "Salice Silentia+ Inset", "Grass Tiomos Inset", "Berta Inset Face-Frame"], null, false],
  ["best-surface-mount-decorative-hinges", "best surface mount cabinet hinges", "Best Exposed Non-Mortise & Finial Butt Hinges", "Classic visible barrel and ball-tip finial hinges for inset and traditional cabinets. Compare Amerock BP8700, Hickory Hardware, and Liberty.", ["Amerock BP8700 Non-Mortise", "Amerock BPR3429 Finial Butt", "Hickory Hardware Traditional", "Liberty Satin Nickel Butt"], null, false],
  ["best-lazy-susan-corner-cabinet-hinges", "best lazy susan cabinet hinges", "Best 165° & 170° Lazy-Susan Bi-Fold Corner Hinges", "Fix drooping pie-cut corner doors with matched 165°/170° frame hinges and 60° bi-fold center hinges. Compare Blum, Salice, and Rok Hardware.", ["Blum CLIP top 170° (71T6550)", "Blum Bi-Fold 60° (79T8500)", "Salice 165° Corner Hinge", "Rok Lazy-Susan Hinge Kit"], null, false],
  ["best-45-degree-blind-corner-hinges", "best blind corner cabinet hinges", "Best 45° & 90° Blind-Corner Cabinet Hinges", "Diagonal corner wall cabinets (45°) and blind-corner base cabinets (90°) need angled hinge arms. Compare Blum, Salice, and Grass.", ["Blum 45° Angled Hinge", "Blum Blind Corner 95° (79B9550)", "Salice 45° Diagonal Hinge", "Grass Tiomos Blind Corner"], null, false],
  ["best-zero-protrusion-cabinet-hinges", "best zero protrusion cabinet hinges", "Best Zero-Protrusion Hinges for Pull-Out Trays", "Stop internal roll-out pantry shelves from scraping your open cabinet door. Compare Blum 155° zero-protrusion, Salice 155°, and Grass.", ["Blum CLIP top 155° (71B7550)", "Salice 155° Zero-Protrusion", "Grass Tiomos 155°", "Berta 165° Zero-Protrusion"], null, false],
  ["best-clip-on-soft-close-damper-addons", "best soft close cabinet damper add on", "Best Clip-On & Frame Soft-Close Damper Add-Ons", "Upgrade noisy existing hinges to soft-close without replacing a single hinge. Compare Blum BLUMOTION 973A, 971A2500, and Rok dampers.", ["Blum BLUMOTION 973A Clip-On", "Blum 971A2500 Frame Adapter", "Rok Hardware Compact Damper", "Amerock Soft-Close Damper"], null, false],
  ["best-self-closing-variable-overlay-hinges", "best variable overlay cabinet hinges", "Best Self-Closing Variable-Overlay Cabinet Hinges", "Drop-in exposed replacements for 1970s–1990s oak face-frame kitchens. Compare Amerock BPR7551, Liberty H01036C, and Cosmas multi-packs.", ["Amerock BPR7551 10-Pack", "Liberty H01036C Self-Closing", "Cosmas Matte Black 20-Pack", "Ravinte Semi-Concealed 30-Pack"], null, false],
  ["best-soft-close-lid-stay-gas-struts", "best soft close cabinet lid stays", "Best Soft-Close Lid Stays & Upward Cabinet Struts", "Heavy-duty lift-up stays and soft-down struts for over-fridge cabinets, toy chests, and appliance garages. Compare Sugatsune NSDX and Apexstone.", ["Sugatsune NSDX-35 Lid Stay", "Apexstone 100N Gas Strut", "Chibery Soft-Close Stay", "Blum AVENTOS HK-XS (Alt)"], null, false],
  ["best-hinge-repair-plates-mdf-doors", "best cabinet hinge repair plates", "Best Stainless Hinge Repair Plates for Stripped MDF", "Permanently rescue torn-out 35mm hinge screw holes in particleboard and IKEA doors in 5 minutes with stainless reinforcement plates.", ["12-Pack Stainless Repair Plate", "Rok 35mm Hinge Repair Kit", "Chibery Brushed Steel Plates", "Jig + Dowel Repair Kit (Alt)"], null, true],
  ["best-thick-door-concealed-hinges", "best thick door cabinet hinges", "Best Concealed Hinges for Thick & Pantry Doors", "Doors thicker than 7/8\" bind on standard hinges. Compare Blum 95° thick-door hinges (71B9550), Salice, and Grass heavy-duty models.", ["Blum 71B9550 Thick-Door", "Salice 94° Thick-Door Hinge", "Grass Tiomos 95° Profile", "Berta 1\" Door Hinge"], null, false],
  ["blum-clip-top-71b3550-vs-salice", "blum 71b3550 vs salice silentia", "Blum CLIP top 71B3550 vs Salice Silentia+ Compared", "Austrian Blum vs Italian Salice in frameless full-overlay cabinetry: damping feel, deactivation switches, mounting plates, and Amazon pricing.", ["Blum CLIP top 71B3550", "Salice Silentia+ 110°", "Grass Tiomos 110° (Alt)", "Blum 173L6100 Plate"], null, false],
  ["blum-vs-grass-tec-864-hinges", "blum vs grass tec 864 hinges", "Blum Compact vs Grass TEC 864 Face-Frame Hinges", "Compare America's two favorite cabinetmaker face-frame soft-close hinges on 3-stage damping adjustment, overlay options, and price.", ["Blum Compact BLUMOTION 38N", "Grass TEC 864 108°", "Blum Compact 39C (Alt)", "Salice Compact (Alt)"], null, false],
  ["ravinte-vs-rok-soft-close-hinges", "ravinte vs rok cabinet hinges", "Ravinte vs Rok Hardware Budget Soft-Close Hinges", "Can sub-$2.50 budget soft-close hinges replace Blum in a rental remodel? Compare Ravinte and Rok Hardware cycle life and cam adjustment.", ["Ravinte 1/2\" Soft-Close 20-Pack", "Rok Hardware 1/2\" Soft-Close", "Blum 38N355B.08 (Alt)", "Berta 1/2\" Overlay (Alt)"], null, false],
  ["amerock-vs-liberty-exposed-hinges", "amerock vs liberty cabinet hinges", "Amerock vs Liberty Traditional Face-Frame Hinges", "Compare spring tension, finish durability (Matte Black & ORB), and screw-hole compatibility between Amerock BPR7551 and Liberty exposed hinges.", ["Amerock BPR7551", "Liberty H01036C", "Cosmas Semi-Concealed (Alt)", "Hickory Hardware Hinge (Alt)"], null, false],
  ["blum-angle-restriction-clips-review", "blum 86 degree angle restriction clip", "Blum 86° Angle Restriction Clips & Spacer Review", "Stop cabinet doors from slamming into side walls, range hoods, or adjacent pulls with 50-cent snap-in Blum 70T3553 and 38C315B3 clips.", ["Blum 70T3553 (CLIP top 86°)", "Blum 38C315B3 (Compact 86°)", "Blum 173H7100 Plate", "Rok 86° Restrictor Clip"], null, false],
  ["best-1-2-inch-inset-partial-wrap-hinges", "best 3/8 inch inset cabinet hinges", "Best 3/8-Inch Inset Lipped Cabinet Hinges", "Exact-fit semi-concealed 3/8\" inset hinges for vintage rabbeted (lipped) 1960s kitchen cabinet doors. Compare Amerock BPR7628 and Liberty.", ["Amerock BPR7628 3/8\" Inset", "Liberty H0103AC 3/8\" Inset", "Cosmas 3/8\" Inset 20-Pack", "Hickory Hardware 3/8\" Inset"], null, false],
];

const C3_INFO = [
  ["face-frame-vs-frameless-cabinets", "face frame vs frameless cabinets", "Face-Frame vs Frameless Cabinets: 30-Second Guide", "Open one cabinet door and check the front frame. Learn why this single distinction determines which hinges, mounting plates, and slides fit.", ["Blum 38N355B.08", "Blum 71B3550"], null, true],
  ["how-to-measure-cabinet-door-overlay", "how to measure cabinet door overlay", "How to Measure Cabinet Door Overlay Accurately", "Use the simple painter's tape trick to measure 1/2\", 3/4\", 1-1/4\", 1-3/8\", full overlay, half overlay, and flush inset cabinet doors.", ["Blum Compact 38N", "Blum Compact 39C"], null, true],
  ["35mm-euro-hinge-cup-bore-specs", "35mm hinge cup bore distance", "35mm European Hinge Cup Bore Specs (Tab & Depth)", "Understand the K tab distance (3mm–6mm), 12mm–13mm cup depth, and 45mm vs 48mm screw-hole boring patterns before drilling cabinet doors.", ["Kreg KHI-HINGE Jig"], null, true],
  ["how-to-adjust-european-cabinet-hinges", "how to adjust cabinet hinges 3 way", "3-Way European Cabinet Hinge Adjustment Guide", "Level sagging, crooked, or rubbing cabinet doors in 2 minutes using the height, side-to-side overlay, and in/out depth cam screws.", ["Blum CLIP top 71B3550"], null, true],
  ["stop-cabinet-doors-hitting-adjacent-wall", "cabinet door hits wall fix", "Stop Cabinet Doors From Hitting Walls & Appliances", "When to snap an 86° angle restriction clip into your Blum or Salice hinge—and how to protect drywall and stainless fridge edges.", ["Blum 70T3553 86° Clip"], null, false],
  ["convert-exposed-hinges-to-hidden", "convert exposed hinges to concealed", "Convert Exposed Hinges to Hidden Soft-Close", "Can you swap old 1980s semi-concealed hinges for hidden European hinges? Check stile width, 3/8\" lipped rabbets, hole filling, and overlay.", ["Kreg KHI-HINGE", "Blum 38N355B.08"], null, false],
  ["lazy-susan-corner-hinge-troubleshooting", "adjust lazy susan cabinet door hinges", "Fix Drooping Lazy-Susan Corner Cabinet Doors", "Understand the two-hinge timing system (170° cabinet hinge + 60° center bi-fold hinge) and adjust gap symmetry without pinching fingers.", ["Blum 170° + 60° Hinge Kit"], null, false],
  ["zero-protrusion-hinge-tray-clearance", "zero protrusion hinge clearance", "Zero-Protrusion Hinge Rules for Pull-Out Trays", "Calculate exact door-thickness intrusion when doors open 90° so internal roll-out pantry drawers clear cleanly without thick spacer blocks.", ["Blum 155° Zero-Protrusion"], null, false],
  ["how-many-hinges-per-cabinet-door", "how many hinges per cabinet door", "How Many Hinges Does a Cabinet Door Need? Chart", "Exact door-height (24\" to 90\") and MDF vs solid-wood weight chart telling you when to use 2, 3, 4, or 5 concealed hinges.", ["Blum CLIP top 71B3550"], null, false],
  ["fix-stripped-hinge-screws-mdf", "fix stripped cabinet hinge holes mdf", "Fix Stripped Hinge Screws in Particleboard & MDF", "Compare stainless hinge repair plates, glued hardwood dowels + wood glue, golf tees, and threaded brass inserts for permanent holding power.", ["Stainless Hinge Repair Plates"], null, false],
  ["add-soft-close-dampers-existing-hinges", "add soft close to existing cabinets", "Add Soft-Close Dampers to Non-Soft-Close Hinges", "Should you use 1 or 2 clip-on Blum 973A dampers per door? Compare clip-on vs corner-frame dampers for light uppers and tall pantries.", ["Blum BLUMOTION 973A"], null, false],
  ["troubleshoot-soft-close-hinges-slamming", "soft close hinge stopped working", "Why Soft-Close Hinges Slam or Stop Halfway", "Diagnose disabled BLUMOTION switches, cold-kitchen oil viscosity, over-damped light doors, and worn hydraulic cartridges.", ["Blum 38N355B.08"], null, false],
  ["inset-cabinet-door-reveal-spacing", "inset cabinet door gap spacing", "Inset Cabinet Door Reveal Spacing (3/32\" Rule)", "Dial in razor-even 3/32\"–1/8\" gaps around flush inset doors and pair non-self-closing butt hinges with hidden magnetic catches.", ["Jiayi Magnetic Catch", "Blum 71B3750"], null, false],
  ["thick-cabinet-door-hinge-interference", "thick cabinet door hinge chart", "Thick Cabinet Door (7/8\"–1-1/8\") Hinge Selection", "Prevent adjacent-door corner collisions ('swing interference') on mitered raised-panel and custom thick doors using minimum-gap charts.", ["Blum 71B9550 Thick-Door"], null, false],
  ["flip-up-cabinet-lid-stay-torque-math", "calculate cabinet lid stay torque", "Upward-Opening Cabinet Lid Stay Torque Formula", "Calculate exact inch-pounds and Newton-meters (door height × weight × 0.5) so flip-up stays neither slam shut nor fly open.", ["Sugatsune NSDX Lid Stay"], null, false],
  ["blind-corner-vs-diagonal-hinge-geometry", "45 degree vs blind corner hinge", "45° Diagonal vs 90° Blind-Corner Hinge Geometry", "Identify the exact hinge angle needed for pie-cut, lazy-Susan, diagonal wall corner, and recessed blind-corner base cabinets.", ["Blum 45° & 95° Hinges"], null, false],
  ["dowel-vs-screw-on-hinge-cups", "dowel vs screw on cabinet hinges", "Dowel-Mount vs Screw-On vs Inserta Hinge Cups", "Know which 35mm hinge cup style fits your factory-bored door: #6 × 5/8\" wood screws, 8mm press-in nylon dowels, or tool-free Inserta.", ["Blum 71B3550 Screw-On"], null, false],
  ["lipped-rabbeted-cabinet-door-hinges", "3/8 inch inset lipped door hinge", "Identifying 3/8\" Inset Lipped Cabinet Doors", "Measure the stepped 3/8\" × 3/8\" rabbet cut on the back of vintage 1950s–1970s kitchen doors so you order the exact wrap-around hinge.", ["Amerock BPR7628"], null, false],
  ["hinge-mounting-plate-height-0mm-3mm", "cabinet hinge mounting plate height", "Euro Hinge Mounting Plates: 0mm vs 3mm Explained", "How changing a $1.50 cruciform mounting plate (0mm, 3mm, 6mm) changes your door overlay by ±3mm without re-boring the 35mm cup.", ["Blum 173L6100 0mm Plate"], null, false],
  ["prevent-hinge-screw-blowout-3-4-doors", "cabinet hinge screw length 3/4 door", "Exact Hinge Screw Length for 3/4\" & 5/8\" Doors", "Why #6 × 5/8\" deep-thread wood screws hold better than 1/2\" screws without poking through the finished face of your cabinet door.", ["#6 x 5/8\" Cabinet Hinge Screws"], null, false],
  ["lubricate-squeaky-cabinet-hinges", "fix squeaky cabinet hinges", "How to Quiet Squeaky Cabinet Hinges Permanently", "Choose dry PTFE spray or white lithium grease over messy oil that drips onto painted wood—and never oil sealed soft-close dampers.", ["Dry PTFE / Silicone Lubricant"], null, false],
];

const C4_TRANS = [
  ["best-soft-close-undermount-drawer-slides", "best undermount drawer slides", "Best Soft-Close Undermount Drawer Slides Compared", "Hide glides beneath dovetail drawers for a custom kitchen feel. Compare Blum TANDEM 563H, Salice Futura, Grass Dynapro, and Probrico.", ["Blum TANDEM plus BLUMOTION 563H", "Salice Futura Undermount", "Grass Dynapro Full-Extension", "Probrico Undermount 6-Pair", "VADANIA Undermount Soft-Close"], "Editorial close-up photograph of a solid maple dovetail kitchen drawer pulled open on concealed steel undermount soft-close slides revealing bright orange locking clips", true],
  ["best-100-lb-side-mount-drawer-slides", "best 100 lb side mount drawer slides", "Best 100-lb Side-Mount Ball-Bearing Drawer Slides", "Full-extension 100-lb side-mount slides for kitchen, bath, and workshop drawers. Compare Accuride 3832EC, Knape & Vogt KV 8450FM, and VADANIA.", ["Accuride 3832EC Easy-Close", "Knape & Vogt KV 8450FM", "VADANIA VD1245 Soft-Close", "Probrico 100-lb 6-Pair", "Liberty D806 Soft-Close"], "Sharp 45-degree technical view of a gleaming zinc-plated 100-lb three-section ball-bearing side-mount drawer slide mounted along a clean birch plywood drawer box", true],
  ["best-pull-out-trash-roll-out-slide-kits", "best pull out cabinet trash slides", "Best Pull-Out Trash & Roll-Out Shelf Slide Kits", "Turn deep base cabinets into smooth sliding storage. Compare Rev-A-Shelf 53WC, Lynk Professional chrome trays, and Rev-A-Shelf 4WLS wood shelves.", ["Rev-A-Shelf 53WC-1835DM", "Lynk Professional Roll-Out Shelf", "Rev-A-Shelf 4WLS Wood Tray", "Simplehuman Under-Counter Pull-Out", "Slide-A-Shelf Made-to-Fit"], "Sunlit kitchen base cabinet door swung open showing a heavy-duty chrome pull-out dual trash and roll-out shelf slide assembly glides smoothly toward the viewer", true],
  ["best-heavy-duty-250-500-lb-slides", "best heavy duty 500 lb drawer slides", "Best Heavy-Duty 250- to 500-lb Pantry Drawer Slides", "Extreme-load locking ball-bearing slides for under-stair storage, tall spice pantries, and cast-iron cabinets. Compare VADANIA VD2053 and KV 8800.", ["VADANIA VD2053 250-lb", "VADANIA VD2576 500-lb", "Knape & Vogt KV 8505 150-lb", "Accuride 9301 500-lb"], null, false],
  ["best-short-bathroom-vanity-slides", "best 14 inch 16 inch drawer slides", "Best 12\", 14\" & 16\" Bathroom Vanity Drawer Slides", "Shallow 18\" and 21\" bathroom vanities need compact slides. Compare Blum TANDEM 563H 15\", Accuride 3832EC 14\"/16\", and KV 8450FM.", ["Blum TANDEM 563H3810B (15\")", "Accuride 3832EC 14\"/16\"", "Knape & Vogt KV 8450FM 16\"", "VADANIA 12\"–16\" Soft-Close"], null, false],
  ["best-18-and-21-inch-kitchen-slides", "best 21 inch undermount drawer slides", "Best 18\" & 21\" Standard Kitchen Drawer Slides", "Exact-length slides for standard 24\"-deep US base cabinets. Compare Blum 563H5330B (21\"), Salice Futura 21\", and Accuride 3832EC 22\".", ["Blum TANDEM 563H 21\"", "Salice Futura 21\" Undermount", "Accuride 3832EC 22\"", "Grass Dynapro 21\""], null, false],
  ["best-22-and-24-inch-deep-drawer-slides", "best 24 inch drawer slides", "Best 22\" & 24\" Deep Pantry & Closet Drawer Slides", "Long-travel full-extension slides for extra-deep kitchen islands, wardrobes, and garage built-ins. Compare Accuride, KV, and VADANIA.", ["Accuride 3832EC 24\"", "Knape & Vogt KV 8450FM 24\"", "VADANIA 24\" Soft-Close", "Blum 563H 21\" (Alt)"], null, false],
  ["best-center-mount-drawer-slide-kits", "best center mount drawer slides", "Best Center-Mount Drawer Slide & Track Repair Kits", "Fix wobbling single-track antique and dresser drawers. Compare Knape & Vogt KV 1129, Prime-Line R 7227 (Kenlin Rite-Trak II), and Rok.", ["Prime-Line R 7227 Kenlin Kit", "Knape & Vogt KV 1129 22\"", "Rok Hardware Rite-Trak II", "Delta Glide 50 Replacement"], null, false],
  ["best-bottom-mount-euro-epoxy-slides", "best bottom mount epoxy drawer slides", "Best Bottom-Mount Epoxy Euro Roller Drawer Slides", "Simple 3/4-extension white epoxy self-closing roller slides for quick rental replacements. Compare Blum 230M, Liberty D688, and KV 1300.", ["Blum 230M Epoxy Roller", "Liberty D688 Self-Closing", "Knape & Vogt KV 1300", "Prime-Line R 7211"], null, false],
  ["best-push-to-open-drawer-slides", "best push to open drawer slides", "Best Push-to-Open Handleless Drawer Slides", "Touch-release undermount and side-mount slides for sleek handleless kitchens. Compare Blum TIP-ON BLUMOTION, VADANIA, and Salice.", ["Blum TANDEM TIP-ON", "VADANIA Push-to-Open Side", "Salice Futura Push", "Probrico Touch-Release"], null, false],
  ["best-rear-mounting-brackets-slides", "best drawer slide rear brackets", "Best Rear Mounting Brackets for Face-Frame Slides", "Stop stapled plastic sockets from snapping inside face-frame cabinets. Compare Blum 295.3750.01 steel brackets, Accuride, and Rok sockets.", ["Blum 295.3750.01 Steel", "Blum T51.1901 Locking Clip", "Accuride 2955 Face-Frame Kit", "Rok Plastic/Metal Rear Socket"], null, false],
  ["best-keyboard-pencil-drawer-slides", "best under desk keyboard drawer slides", "Best Keyboard & Under-Desk Pencil Drawer Slides", "Height-adjustable under-table slides with hold-out detents for home-office desks and craft benches. Compare Accuride 2109 and KV 8150.", ["Accuride 2109 Keyboard Slide", "Knape & Vogt KV 8150", "VADANIA 14\" Keyboard Slide", "VIVO Adjustable Tray Slide"], null, false],
  ["blum-tandem-563h-vs-563f-review", "blum tandem 563h vs 563f", "Blum TANDEM 563H vs 563F: Thickness & Fit Review", "The #1 Blum ordering mistake: 563H fits 1/2\"–5/8\" drawer sides, while 563F fits 3/4\" thick drawer sides. Exact clearance math inside.", ["Blum TANDEM 563H (5/8\" max)", "Blum TANDEM 563F (3/4\" max)", "Blum MOVENTO 763H (Alt)", "Blum T51.1901 Clips"], null, true],
  ["blum-tandem-vs-salice-futura-vs-grass", "blum tandem vs salice futura", "Blum TANDEM vs Salice Futura vs Grass Dynapro", "Three-way flagship comparison of the top undermount soft-close glides on load capacity, front adjustment, noise, and face-frame brackets.", ["Blum TANDEM plus 563H", "Salice Futura Full-Extension", "Grass Dynapro", "Probrico Undermount (Alt)"], null, false],
  ["accuride-3832ec-vs-kv-8450fm", "accuride 3832ec vs kv 8450fm", "Accuride 3832EC vs Knape & Vogt KV 8450FM", "Compare the two dominant 100-lb soft-close side-mount ball-bearing slides on pull force, cam height adjustment, lever disconnect, and price.", ["Accuride 3832EC", "Knape & Vogt KV 8450FM", "Knape & Vogt KV 8400 (Alt)", "VADANIA VD1245 (Alt)"], null, false],
  ["blum-movento-763h-vs-tandem-563h", "blum movento vs tandem", "Blum MOVENTO 763H vs TANDEM 563H Compared", "Is Blum MOVENTO's 125-lb rating and synchronized 4D tilt adjustment worth upgrading over TANDEM 563H for heavy kitchen pot drawers?", ["Blum MOVENTO 763H (125-lb)", "Blum TANDEM 563H (100-lb)", "Grass Dynapro (Alt)", "Salice Futura (Alt)"], null, false],
  ["vadania-vs-probrico-drawer-slides", "vadania vs probrico drawer slides", "VADANIA vs Probrico Budget Soft-Close Slides", "Side-by-side durability and steel-gauge comparison of Amazon's two best-selling budget ball-bearing drawer slide packs.", ["VADANIA VD1245 Soft-Close", "Probrico 100-lb Soft-Close", "Accuride 3832EC (Alt)", "KV 8450FM (Alt)"], null, false],
  ["rev-a-shelf-vs-lynk-professional", "rev a shelf vs lynk professional", "Rev-A-Shelf vs Lynk Professional Pull-Out Trays", "Compare solid maple Rev-A-Shelf organizers with Blum slides against heavy-gauge chrome Lynk Professional roll-out shelves for base cabinets.", ["Rev-A-Shelf 4WLS Wood Tray", "Lynk Professional Chrome Tray", "Rev-A-Shelf 53WC Trash", "Simplehuman Pull-Out (Alt)"], null, false],
];

const C4_INFO = [
  ["undermount-vs-side-mount-drawer-slides", "undermount vs side mount drawer slides", "Undermount vs Side-Mount vs Center-Mount Slides", "Compare width loss, hidden aesthetics, load capacity, installation difficulty, and retrofit cost across all four drawer slide systems.", ["Blum TANDEM 563H", "Accuride 3832EC"], null, true],
  ["how-to-measure-drawer-slides", "how to measure for drawer slides", "How to Measure Drawer Boxes for Replacement Slides", "Measure cabinet interior depth, opening width, and drawer box side thickness in 4 steps so your new slides bolt straight in.", ["Accuride 3832EC", "Blum TANDEM 563H"], null, true],
  ["drawer-slide-side-clearance-math", "drawer slide side clearance chart", "Drawer Slide Side-Clearance Math (1/2\" vs 3/16\")", "Why side-mount ball-bearing slides need 1/2\" per side (1\" total) while Blum undermounts calculate from exact 5/8\" or 3/4\" side thickness.", ["Blum TANDEM 563H", "Blum TANDEM 563F"], null, true],
  ["notch-drawer-box-for-blum-tandem", "how to notch drawer for undermount slides", "How to Notch a Drawer Box for Blum TANDEM Slides", "Exact rear notch dimensions (33mm × 14mm) and 6mm hook-pin bore location required for concealed undermount soft-close glides.", ["Blum TANDEM 563H + T51.1901"], null, false],
  ["face-frame-drawer-slide-installation", "install drawer slides face frame", "Installing Drawer Slides in Face-Frame Cabinets", "Choose between snap-in rear mounting sockets and flush side spacer blocks when upgrading side-mount or undermount slides behind a face frame.", ["Blum 295.3750.01 Brackets"], null, false],
  ["fix-soft-close-drawer-not-closing", "soft close drawer wont close fix", "Why Soft-Close Drawers Won't Pull Shut (Fixes)", "Diagnose out-of-square racking, tight width pinch, unengaged trigger hooks, and recessed face-frame interference in minutes.", ["Accuride 3832EC"], null, false],
  ["how-to-remove-any-drawer-slide", "how to remove drawer with slides", "How to Release & Remove Every Drawer Slide Type", "Step-by-step release instructions for black lever disconnects, orange Blum locking clips, lift-out Euro rollers, and center-track stops.", ["Blum T51.1901 Clips"], null, false],
  ["replace-broken-kenlin-rite-trak-socket", "replace kenlin rite trak ii", "Replace Broken Kenlin Rite-Trak II Drawer Guides", "Swap cracked plastic rear center-mount sockets on Ashley, Broyhill, and Vaughan-Bassett dressers in 10 minutes with Prime-Line R 7227.", ["Prime-Line R 7227"], null, false],
  ["convert-epoxy-rollers-to-ball-bearing", "replace epoxy slides with ball bearing", "Upgrade Epoxy Roller Slides to Ball-Bearing Slides", "Verify your existing 1/2\" side gap and drawer bottom clearance before swapping 3/4-extension white rollers for full-extension soft-close.", ["Accuride 3832EC 22\""], null, false],
  ["heavy-duty-drawer-slide-load-math", "drawer slide weight capacity chart", "Heavy-Duty Drawer Slide Load-Rating Math Explained", "Understand dynamic vs static load ratings, 18\" test-length de-rating, and how much cast-iron or canned pantry goods actually weigh.", ["VADANIA VD2053 250-lb"], null, false],
  ["fix-sagging-wide-kitchen-drawers", "fix sagging wide kitchen drawer", "Fix Sagging & Racking 30\"–36\" Wide Drawers", "Reinforce flexing 1/4\" drawer bottoms and install lateral stabilizer rods so wide pot drawers glide straight when pulled from one side.", ["Blum Lateral Stabilizer Kit"], null, false],
  ["lubricate-clean-ball-bearing-slides", "how to lubricate drawer slides", "How to Clean & Lubricate Gritty Drawer Slides", "Why WD-40 attracts kitchen grease and sawdust—and how to degrease steel ball tracks and apply dry silicone or white lithium grease.", ["White Lithium / Dry PTFE Spray"], null, false],
  ["retrofit-cabinet-door-pull-out-trash", "convert cabinet to pull out trash", "Convert a Base Cabinet Door to Pull-Out Trash", "Check plumbing clearance, door-mount bracket reinforcement, and full-extension slide alignment before drilling your cabinet face.", ["Rev-A-Shelf 53WC"], null, false],
  ["add-roll-out-shelves-behind-doors", "install pull out shelves face frame", "Add Roll-Out Shelves Behind Face-Frame Doors", "Calculate hinge-barrel clearance and wooden shim thicknesses so sliding pot trays never scrape your open cabinet door.", ["Lynk Professional", "Blum 155° Hinge"], null, false],
  ["drawer-bottom-recess-undermount-spec", "undermount slide bottom recess", "1/2\" Drawer Bottom Recess for Undermount Slides", "Why concealed Blum and Salice slides fail if your drawer bottom sits flush—and how to add spacer strips when retrofitting old boxes.", ["Blum TANDEM 563H"], null, false],
  ["full-extension-vs-over-travel-slides", "full extension vs 3/4 drawer slides", "3/4-Extension vs Full-Extension vs Over-Travel", "See how much extra rear drawer access you gain (and whether countertop overhang makes over-travel slides worth the extra $12/pair).", ["Accuride 3832EC"], null, false],
  ["fix-drawer-sliding-open-by-itself", "drawer keeps sliding open fix", "Why a Kitchen Drawer Slides Open by Itself", "Check cabinet floor-level slope, missing hold-in detents, and slightly tilted rear mounting brackets to stop phantom opening drawers.", ["Accuride 3832EC Easy-Close"], null, false],
  ["inset-drawer-front-slide-setback", "inset drawer slide setback", "Inset Drawer Front Slide Setback Calculations", "Set back your side-mount or undermount slides by exact drawer-front thickness (3/4\" + 1/16\" bumper) for razor-flush inset drawers.", ["Blum TANDEM 563H"], null, false],
  ["screw-sizes-for-drawer-slide-mounting", "drawer slide screw size euro vs wood", "Drawer Slide Screws: #8 Pan-Head vs 5mm Euro", "Pick low-profile truss or pan-head screws that clear rolling ball cages without binding inside 1/2\" side-mount tracks.", ["#8 x 1/2\" Pan-Head Screws"], null, false],
  ["undermount-slide-width-tolerance-fix", "drawer box too wide for slides", "What to Do If Your Drawer Box Is 1/16\" Too Wide", "Measure binding pinch points on side-mount and undermount installations—and safely plane, shim, or switch to thinner 3/8\" slides.", ["Accuride 3832EC"], null, false],
];

const C5_TRANS = [
  ["best-cabinet-hardware-drilling-jigs", "best cabinet hardware jig", "Best Cabinet Hardware Drilling Jigs Compared", "Drill 40+ straight, repeatable pull and knob holes with zero guesswork. Compare Kreg KHI-PULL-PRO, True Position TP-1934, King&Charles, and Milescraft.", ["Kreg KHI-PULL-PRO", "True Position Tools TP-1934", "King&Charles Aluminum Jig", "Milescraft 1319 CabinetMate", "Kreg KHI-PULL Standard"], "Clean 40-degree woodworking workshop photograph of an anodized aluminum cabinet hardware drilling jig with hardened steel bushings clamped squarely onto a painted Shaker door", true],
  ["true-position-tp1934-vs-kreg-pro", "true position tp-1934 vs kreg pro", "True Position TP-1934 vs Kreg KHI-PULL-PRO Jig", "Is the $209 True Position TP-1934 worth 4× the price of the $44 Kreg KHI-PULL-PRO? Compare tolerances, anodized aluminum rigidity, and speed.", ["True Position Tools TP-1934", "Kreg KHI-PULL-PRO", "King&Charles Aluminum Jig (Alt)", "Kreg KHI-PULL (Alt)"], "Overhead editorial flat-lay comparing a professional anodized aluminum cabinet hardware jig next to a compact blue-and-aluminum DIY drilling jig on an oak workbench", true],
  ["best-35mm-concealed-hinge-jigs", "best 35mm concealed hinge jig", "Best 35mm European Concealed Hinge Boring Jigs", "Bore clean 35mm hinge cups with a regular handheld drill. Compare Kreg KHI-HINGE, Milescraft 1324 EuroHingeJig, Massca Pro, and Rockler.", ["Kreg KHI-HINGE", "Milescraft 1324 EuroHingeJig", "Massca Aluminum 35mm Jig", "Rockler JIG IT Hinge Plate", "Freud FB-107 35mm Bit (Alt)"], "Close-up action-style workshop detail of a precision 35mm concealed hinge boring jig with carbide Forstner bit clamped onto the edge of a natural maple cabinet door", true],
  ["best-pro-aluminum-hardware-jigs", "best aluminum cabinet hardware jig", "Best Pro Aluminum Hardware Jigs With Steel Bushings", "Zero-flex CNC aluminum templates built for remodeling crews and wide Shaker drawer fronts. Compare TP-1934, Kreg Pro, and King&Charles.", ["True Position TP-1934", "True Position TP-1935 Extended", "Kreg KHI-PULL-PRO", "King&Charles Aluminum Jig"], null, false],
  ["best-drawer-slide-mounting-jigs", "best drawer slide jig", "Best Drawer Slide Mounting & Alignment Jigs", "Install side-mount and undermount drawer slides dead-level solo using magnetic third-hand jigs. Compare Kreg KHI-SLIDE, Rockler, and Milescraft.", ["Kreg KHI-SLIDE", "Rockler Universal Slide Jig", "Milescraft DrawerJig", "Fivalo Magnetic Slide Jig"], null, false],
  ["best-cabinet-door-mounting-jigs", "best cabinet door mounting jig", "Best Cabinet Door Mounting & Reveal-Spacing Jigs", "Hang upper and lower cabinet doors solo with exact 1/8\" horizontal reveals. Compare Kreg KHI-CDIJ, Rockler, and Milescraft.", ["Kreg KHI-CDIJ", "Kreg KHI-CDIJ-PRO", "Rockler Door Mounting Jig", "U-Scribe Jig Set"], null, false],
  ["best-8-32-m4-screw-cutters-kits", "best cabinet screw cutter 8-32", "Best #8-32 & M4 Screw Cutters and Assortment Kits", "Cleanly shear long breakaway cabinet screws without ruining threads. Compare Klein Tools 1010, Channellock, and 120-piece #8-32 kits.", ["Klein Tools 1010 Wire/Screw Cutter", "Channellock 909 Crimper/Cutter", "#8-32 Assortment Kit (1\"–2\")", "M4 Metric Screw Kit"], null, false],
  ["best-35mm-forstner-bits-hinges", "best 35mm forstner bit cabinet hinges", "Best 35mm Carbide Forstner Bits for Cabinet Hinges", "Avoid burning hard maple or chipping melamine. Compare Freud FB-107, Fisch Wave Cutter, Yonico carbide, and CMT 35mm boring bits.", ["Freud FB-107 35mm", "Fisch Wave Cutter 35mm", "CMT 537.350.31 35mm", "Yonico 43036S Carbide"], null, false],
  ["best-brad-point-drill-bits-cabinets", "best drill bit for cabinet hardware", "Best 3/16\" (5mm) Brad-Point Bits for Cabinets", "Stop drill bit wandering and plywood blowout using sharp Brad-point bits. Compare Fisch, Bosch, DEWALT, and Snappy 3/16\" bits.", ["Fisch Brad-Point Bit Set", "Bosch BPT316 3/16\" Bit", "DEWALT DW1707 Brad-Point", "Snappy 5mm Shelf/Pull Bit"], null, false],
  ["best-self-centering-vix-hinge-bits", "best self centering hinge drill bit", "Best Self-Centering Hinge Drill Bits (Vix Bits)", "Keep #6 and #8 hinge screws dead-center inside countersunk plates so doors never pull out of alignment. Compare Snappy Tools and Bosch.", ["Snappy Tools 5-Piece Vix Set", "Bosch CC2430 Clic-Change", "DEWALT DW2568 #6/#8/#10", "Milescraft CenterBit"], null, false],
  ["best-laser-levels-cabinet-alignment", "best laser level for cabinets", "Best Cross-Line Laser Levels for Cabinet Alignment", "Project crisp green horizontal lines across whole kitchen runs for dead-level pulls and upper boxes. Compare Bosch, Huepar, and DEWALT.", ["Bosch GLL30 Self-Leveling", "Huepar Box-1G Green Laser", "DEWALT DW088CG Green", "Bosch GLL 3-330 CG"], null, false],
  ["best-wood-fillers-old-pull-holes", "best wood filler for cabinet holes", "Best Wood Fillers & Epoxy for Old Cabinet Holes", "Zero-shrink two-part fillers that never telegraph through fresh cabinet paint. Compare Bondo Wood Filler, DAP Plastic Wood-X, and Mohawk.", ["Bondo All-Purpose Wood Filler", "DAP Plastic Wood-X", "Mohawk Epoxy Putty Stick", "Famowood Glaze Coat"], null, false],
  ["best-cabinet-door-bumpers-pads", "best cabinet door bumpers", "Best Rubber Bumpers & Sound-Dampening Door Pads", "Quiet closing doors and protect fresh enamel paint with clear hemispherical polyurethane bumpers. Compare 3M Bumpon and GorillaPads.", ["3M Bumpon SJ5302 Clear", "GorillaPads Cabinet Bumpers", "X-Protector 100-Pack", "Felt Quiet Pads"], null, false],
  ["kreg-khi-pull-vs-khi-pull-pro", "kreg khi-pull vs khi-pull-pro", "Kreg KHI-PULL vs KHI-PULL-PRO: Which to Buy?", "Polymer $24 Kreg KHI-PULL vs all-aluminum $44 KHI-PULL-PRO. Compare max 5\" vs 10\" pull reach, reversible flip speed, and bushing wear.", ["Kreg KHI-PULL ($24)", "Kreg KHI-PULL-PRO ($44)", "True Position TP-1934 (Alt)", "King&Charles Jig (Alt)"], null, true],
  ["king-charles-vs-milescraft-cabinetmate", "king and charles vs milescraft jig", "King&Charles vs Milescraft 1319 CabinetMate Jig", "Budget aluminum sleeve jig vs quick-flip polycarbonate template: which sub-$30 jig drills straighter holes across a 35-piece kitchen?", ["King&Charles Aluminum Jig", "Milescraft 1319 CabinetMate", "Kreg KHI-PULL (Alt)", "Liberty AN0256C-G (Alt)"], null, false],
  ["kreg-khi-hinge-vs-milescraft-1324", "kreg khi-hinge vs milescraft eurohingejig", "Kreg KHI-HINGE vs Milescraft 1324 EuroHingeJig", "Compare the two top-selling 35mm hinge boring jigs on carbide bit quality, depth-stop accuracy, dust clearing, and 3mm–6mm tab indexing.", ["Kreg KHI-HINGE", "Milescraft 1324 EuroHingeJig", "Massca Pro 35mm (Alt)", "Freud FB-107 (Alt)"], null, false],
  ["kreg-khi-slide-drawer-jig-review", "kreg khi-slide drawer jig review", "Kreg KHI-SLIDE Drawer Slide Jig Review & Guide", "Hands-on spec review of the Kreg KHI-SLIDE pair for solo face-frame and frameless drawer slide installs—plus top metal alternatives.", ["Kreg KHI-SLIDE", "Rockler Universal Slide Jig", "Milescraft DrawerJig", "Fivalo Magnetic Jig"], null, false],
];

const C5_INFO = [
  ["how-to-set-up-cabinet-hardware-jig", "how to use cabinet hardware jig", "How to Set Up a Cabinet Hardware Jig Step by Step", "Zero-error workflow for upper doors, lower doors, and centered Shaker drawer fronts—plus the #1 mistake of forgetting to flip left/right stops.", ["Kreg KHI-PULL-PRO"], null, true],
  ["drill-cabinets-without-splintering", "drill cabinet doors without tear out", "Drill Cabinet Doors With Zero Wood Splintering", "Stop ugly exit-hole blowout on painted wood and melamine using a clamped sacrificial backing block, painter's tape, and a 3/16\" Brad-point bit.", ["Fisch Brad-Point Bits", "Quick-Grip Clamps"], null, true],
  ["bore-35mm-hinge-cup-without-blowout", "how to drill 35mm hinge hole", "Bore 35mm Hinge Cups Without Drilling Through", "Set your Forstner bit depth stop cleanly to 1/2\" (12.7mm) on 3/4\" doors—remembering the center spur point extends 1.5mm deeper than the rim.", ["Kreg KHI-HINGE", "Freud FB-107"], null, true],
  ["fill-old-pull-holes-painted-cabinets", "how to fill old cabinet pull holes", "Plug & Fill Old Cabinet Holes Invisibly (Painted)", "Glue hardwood dowels, skim with two-part Bondo wood filler, sand flush to 220 grit, and prime with shellac so old bores never shrink back.", ["Bondo Wood Filler"], null, true],
  ["hide-old-pull-holes-stained-oak", "fill cabinet holes stained oak", "Hide Old Cabinet Pull Holes on Stained Oak & Wood", "Match wood grain using tinted epoxy putty sticks and furniture graining pens—plus when a beveled backplate looks cleaner than filling.", ["Mohawk Epoxy Putty", "Cosmas Backplates"], null, false],
  ["drill-glass-mirrored-cabinet-fronts", "drill glass cabinet door hardware", "Drilling Mirrored or Glass Cabinet Fronts Safely", "Mount knobs through glass-overlay or mirrored vanity doors using diamond core bits, water cooling, and cushioned silicone bushings.", ["Diamond Core Glass Drill Bit"], null, false],
  ["fix-misdrilled-crooked-pull-hole", "fix crooked cabinet pull hole", "Rescue a Crooked Misdrilled Cabinet Pull Hole", "Accidentally drilled 1/8\" off-level? Decide between slightly elongating the hole (hidden by the pull foot + washer) or dowel-and-rebore.", ["Truss-Head Washers", "Bondo Wood Filler"], null, false],
  ["install-long-pulls-wide-drawers", "install 12 inch pull wide drawer", "Install 8\"–12\" Pulls Beyond a 5-Inch Jig's Reach", "Use a crisp centerline transfer, painter's tape, and a shop-made story stick to install oversized 224mm–305mm pulls dead-level.", ["Bosch GLL30 Laser Level"], null, false],
  ["align-drawer-slides-dead-level", "how to level drawer slides", "Align Drawer Slides Dead-Level Front to Back", "Keep side-mount and undermount pairs strictly parallel from the face frame to the back cabinet wall using spacer blocks and a laser.", ["Kreg KHI-SLIDE", "Bosch GLL30"], null, false],
  ["hang-cabinet-doors-solo-even-gaps", "how to hang cabinet doors evenly", "Hang Cabinet Doors Solo With Even 1/8\" Reveals", "Use a door-mounting jig, playing-card shims, and 3-way hinge cams to line up an entire bank of upper and lower Shaker doors alone.", ["Kreg KHI-CDIJ"], null, false],
  ["what-size-drill-bit-for-cabinet-pulls", "drill bit size for cabinet pulls", "What Size Drill Bit for Cabinet Pulls? (#8-32 / M4)", "Why 3/16\" (4.8mm) is the universal sweet spot for #8-32 and M4 cabinet screws—giving clean clearance with 1/32\" micro-adjustment wiggle.", ["Bosch 3/16\" Brad-Point"], null, false],
  ["make-diy-plywood-cabinet-hardware-jig", "diy cabinet hardware jig template", "How to Make a DIY Plywood Hardware Jig (vs Buying)", "Build a dead-accurate L-shaped scrap-plywood jig for a 6-door bathroom vanity—and know why 40-door kitchens justify hardened steel bushings.", ["Kreg KHI-PULL"], null, false],
  ["remove-stripped-cabinet-pull-screw", "remove stripped cabinet knob screw", "Remove a Stripped or Stuck Cabinet Pull Screw", "Extract spinning or rounded-out #8-32 screws safely from inside tight drawer corners using locking pliers, rubber bands, and extractors.", ["Screw Extractor Bit Set"], null, false],
  ["avoid-overtightening-cabinet-pulls", "how tight should cabinet pulls be", "Why Power Drivers Strip Zinc Cabinet Pull Threads", "Set your drill clutch to 3–4 or finish the final two turns with a manual #2 Phillips screwdriver to protect soft brass and zinc posts.", ["#2 Phillips Precision Driver"], null, false],
  ["install-cabinet-hardware-on-thermofoil", "drill thermofoil cabinet doors", "Drilling Thermofoil & Laminate Cabinets Safely", "Prevent vinyl wrap lifting and MDF chipping around screw bores using masking tape, sharp bits, and low-torque hand tightening.", ["Fisch Brad-Point Bits"], null, false],
  ["label-cabinet-doors-before-removal", "how to label cabinet doors painting", "How to Label Doors & Hinges Before Repainting", "Number cabinet doors inside the 35mm hinge cup and bag matching screws before removal so every door returns to its exact opening.", ["Painter's Tape & Zip Bags"], null, false],
  ["remove-rusty-painted-over-hinges", "remove painted over cabinet hinges", "Remove Painted-Over & Rusted Cabinet Hinges", "Score thick latex paint lines with a utility blade first so you never peel whole chunks of veneer or enamel off your face frames.", ["Utility Knife & Heat Gun"], null, false],
  ["check-cabinet-squareness-before-install", "check cabinet door squareness", "Measure Diagonal Squareness Before Drilling Pulls", "Old houses settle. Check whether your cabinet openings are racked before indexing a hardware jig off the door edge vs the countertop.", ["Bosch GLL30 Laser Level"], null, false],
];

const C6_TRANS = [
  ["best-kitchen-hardware-kits-under-100", "best kitchen cabinet hardware under 100", "Best Complete Kitchen Hardware Kits Under $100", "Transform a 30-to-40-piece US kitchen in one afternoon for under $100. Compare Ravinte, Cosmas, Probrico, and Homdiy single-lot combos.", ["Ravinte 30-Pack Pulls + 10 Knobs", "Cosmas 25-Pack + 15 Knobs", "Probrico 40-Piece Combo", "Homdiy Matte Black Kitchen Set", "Goldenwarm 30-Piece Brass"], "Editorial overhead flat-lay on warm honed travertine showing a complete coordinated kitchen renovation hardware kit: brushed brass pulls, matching knobs, screws, and a tape measure", true],
  ["best-mixed-knob-and-pull-bundles", "best matching cabinet knob and pull sets", "Best Matched Knob-and-Pull Kitchen Hardware Sets", "Buy coordinated pulls and knobs engineered from the exact same finish line so brass and matte black tones match across doors and drawers.", ["Amerock Stature Pull + Knob Set", "Asidrama Brushed Brass Combo", "Franklin Brass Barrington Set", "Ravinte Matte Black Combo", "Hickory Hardware Skylark Set"], "Sunlit three-quarter editorial view of a Shaker kitchen corner displaying matching brushed brass 1-1/4-inch door knobs paired with 5-inch horizontal drawer pulls", true],
  ["best-rental-flipper-bulk-hardware", "best bulk cabinet hardware for rentals", "Best Bulk Cabinet Hardware for Rentals & Flips", "Durable, low-cost contractor packs of knobs, 3\" pulls, and 1/2\" overlay hinges that maximize resale appeal per dollar spent.", ["Cosmas 50-Pack Satin Nickel", "Ravinte 50-Pack Matte Black", "Amerock BPR7551 25-Pack", "Rok Soft-Close 20-Pack"], null, true],
  ["best-vanity-hardware-faucet-match-sets", "best bathroom hardware matching sets", "Best Vanity Hardware & Faucet Finish-Matched Sets", "Coordinate your vanity pulls, knobs, towel bar, and faucet across Champagne Bronze, Matte Black, and Brushed Nickel finishes.", ["Amerock Golden Champagne", "Franklin Brass Bath & Pulls", "Delta Trinsic (Finish Ref)", "Asidrama Matte Black"], null, false],
  ["best-laundry-mudroom-hardware-bundles", "best laundry mudroom cabinet hardware", "Best Laundry & Mudroom Locker Hardware Bundles", "Pair heavy-duty coat hooks, bench-drawer cup pulls, and upper-cabinet knobs for cohesive mudroom and laundry room built-ins.", ["Franklin Brass Coat Hooks + Pulls", "Amerock Highland Ridge Suite", "Hickory Hardware Black Iron", "Cosmas Matte Black"], null, false],
  ["best-whole-kitchen-hinge-slide-bundles", "best kitchen hinge and slide bundle", "Best Soft-Close Hinge & Slide Upgrade Bundles", "Convert an entire 20-door, 10-drawer kitchen to silent soft-close hardware. Compare Blum pro kits vs Rok & Ravinte value bundles.", ["Blum 38N 40-Pack + TANDEM", "Rok Soft-Close Hinge + Slide", "Ravinte 40-Pack Hinges", "Accuride 3832EC 10-Pair"], null, false],
];

const C6_INFO = [
  ["cabinet-pull-placement-diagram-shaker", "cabinet hardware placement guide shaker", "Cabinet Pull & Knob Placement Guide (Shaker & Slab)", "Exact rail and stile coordinates for Shaker, flat slab, raised-panel, and beadboard doors—so every pull aligns visually at eye level.", ["Kreg KHI-PULL-PRO"], null, true],
  ["drawer-pull-vertical-placement-guide", "where to place pulls on shaker drawers", "Drawer Pull Placement: Top Rail vs Dead Center?", "Should you center pulls on the recessed inner Shaker panel or mount them on the thicker top rail for tall 12\" pot drawers?", ["Kreg KHI-PULL-PRO"], null, true],
  ["kitchen-cabinet-hardware-cost-guide", "how much to replace kitchen hardware", "Kitchen Cabinet Hardware Replacement Cost Guide", "Real US cost tables for 20-piece galley, 35-piece medium, and 55-piece large kitchens across budget, designer, and solid-brass tiers.", ["Ravinte 30-Pack", "Amerock Stature"], null, true],
  ["count-kitchen-hardware-before-ordering", "how to count kitchen cabinet hardware", "How to Count Pulls, Knobs, Hinges & Slides", "Room-by-room counting checklist (including wide drawers, tall pantries, false fronts, and the +10% same-batch spare buffer).", ["Amerock Stature Suite"], null, true],
  ["upper-vs-lower-hardware-symmetry-rules", "upper vs lower cabinet pull placement", "Upper vs Lower Cabinet Hardware Symmetry Rules", "Line up lower door pulls with adjacent top-drawer pulls or align with the Shaker rail corner? Visual comparison and ergonomic rules.", ["Amerock Blackrock"], null, false],
  ["sink-false-drawer-hardware-rules", "should you put pulls on false drawers", "Should You Put Pulls on False Sink-Front Drawers?", "Weigh visual symmetry, guest-tugging torque, and tip-out sponge-tray retrofits on dummy drawers under kitchen sinks and cooktops.", ["Rev-A-Shelf Tip-Out Tray"], null, false],
  ["rental-flipper-hardware-roi-guide", "cabinet hardware upgrade roi", "Cabinet Hardware Upgrade ROI for Rentals & Flips", "Why spending $90–$180 on matte black or satin nickel pulls delivers one of the fastest visual upgrades in kitchen staging.", ["Cosmas 305 25-Pack"], null, false],
  ["two-size-vs-three-size-pull-rule", "mixing cabinet pull sizes kitchen", "Mixing Pull Sizes: Two-Size vs Three-Size Rule", "Stop your kitchen from looking busy by capping pull lengths to 2 or 3 coordinated sizes across 12\", 24\", and 36\" drawers.", ["Asidrama 5\" / 6-5/16\" / 10\""], null, false],
  ["install-hardware-before-or-after-painting", "drill cabinet hardware before painting", "Drill Cabinet Hardware Before or After Painting?", "Pros and cons of boring new holes before priming vs after final cure—and how to avoid imprinting hardware feet into soft enamel.", ["Bondo Wood Filler", "Kreg KHI-PULL"], null, false],
  ["open-concept-home-hardware-coordination", "match hardware open concept home", "Coordinate Kitchen, Bath & Mudroom Hardware", "Create visual flow across open-concept floor plans without forcing identical pulls into every single room.", ["Amerock Golden Champagne"], null, false],
  ["salvage-vs-replace-old-hinges-slides", "replace hinges when refacing cabinets", "Salvage vs Replace Old Hinges & Slides on Refacing", "Inspect worn 30-year-old drawer rollers and sloppy self-closing hinges before refacing doors—and calculate the incremental upgrade cost.", ["Blum 38N355B.08", "Accuride 3832EC"], null, false],
  ["horizontal-vs-vertical-door-pulls", "horizontal or vertical cabinet pulls", "Horizontal vs Vertical Pulls on Cabinet Doors", "Understand when horizontal door pulls work in ultra-modern slab kitchens vs why vertical pulls remain standard on Shaker cabinets.", ["Asidrama 128mm Pulls"], null, false],
  ["hardware-budget-diy-vs-handyman-cost", "cost to hire someone install pulls", "DIY vs Pro Handyman Cost to Install Hardware", "Compare typical US per-piece installation fees ($5–$12/pull) against buying a $44 Kreg KHI-PULL-PRO jig and finishing in one Saturday.", ["Kreg KHI-PULL-PRO"], null, false],
  ["butlers-pantry-wet-bar-hardware-ideas", "butlers pantry cabinet hardware", "Butler's Pantry & Wet Bar Hardware Sizing Guide", "Use statement latches, crystal knobs, or unlacquered brass in small secondary cabinetry without over-spending on the main kitchen.", ["Goo-Ki Vintage Brass Latch"], null, false],
  ["pantry-tall-cabinet-pull-height", "tall pantry door pull height", "Where to Place Pulls on 84\" & 96\" Pantry Doors", "Set ergonomic reach height (38\"–44\" off the floor) and choose 8\"–12\" vertical pulls for heavy double-door kitchen pantries.", ["Amerock 10\" Pull"], null, false],
  ["dresser-nightstand-hardware-budget", "dresser hardware replacement guide", "Dresser & Nightstand Hardware Replacement Math", "Calculate pull lengths and 2-piece counts for 6-drawer double dressers, tallboys, and mid-century nightstands on a $25–$60 budget.", ["Goldenwarm 10-Pack"], null, false],
  ["dishwasher-panel-pull-alignment", "dishwasher panel pull placement", "Dishwasher Panel Pull Alignment & Mounting", "Center a heavy 12\" appliance pull horizontally along the top rail of your integrated dishwasher panel for optimal downward leverage.", ["Amerock Monument 12\""], null, false],
  ["pre-install-weekend-checklist", "kitchen hardware install checklist", "Weekend Kitchen Hardware Replacement Checklist", "Complete hour-by-hour prep list, tool kit, screw audit, and batch-order inspection for swapping 35+ pieces in one afternoon.", ["Kreg KHI-PULL-PRO", "#8-32 Screw Kit"], null, false],
];

const RAW_BY_CLUSTER = [
  { id: "pulls-and-hole-centers", day1: 10, trans: C1_TRANS, info: C1_INFO },
  { id: "knobs-finishes-and-styles", day1: 9, trans: C2_TRANS, info: C2_INFO },
  { id: "cabinet-hinges-and-overlays", day1: 8, trans: C3_TRANS, info: C3_INFO },
  { id: "drawer-slides-and-glides", day1: 8, trans: C4_TRANS, info: C4_INFO },
  { id: "drilling-jigs-and-tools", day1: 8, trans: C5_TRANS, info: C5_INFO },
  { id: "measurement-placement-and-budget", day1: 7, trans: C6_TRANS, info: C6_INFO },
];

// Verify raw counts strictly
let totalT = 0;
let totalI = 0;
let totalImg = 0;
for (const c of RAW_BY_CLUSTER) {
  totalT += c.trans.length;
  totalI += c.info.length;
  totalImg += c.trans.filter((x) => Boolean(x[5])).length;
  console.log(`${c.id}: ${c.trans.length} trans + ${c.info.length} info = ${c.trans.length + c.info.length} (images: ${c.trans.filter((x) => Boolean(x[5])).length})`);
}
if (totalT !== 125 || totalI !== 125 || totalImg !== 20) {
  console.error(`COUNT MISMATCH: trans=${totalT} (expected 125), info=${totalI} (expected 125), img=${totalImg} (expected 20)`);
  process.exit(1);
}

// Build item objects
const allItems = [];
for (const c of RAW_BY_CLUSTER) {
  const buildEntry = (tuple, type) => {
    const [slug, kw, title, meta, brands, imgBrief, day1Flag] = tuple;
    const isImg = Boolean(type === "transactional" && imgBrief);
    const secondary = [
      kw.replace(/^best\s+/i, "").trim(),
      `${c.id.replace(/-/g, " ")} guide`,
      brands[0] ? `${brands[0]} specs` : "cabinet hardware sizing",
      type === "transactional" ? "amazon hardware comparison" : "cabinet installation math",
    ];
    return {
      slug,
      type,
      cluster: c.id,
      primaryKeyword: kw.toLowerCase(),
      secondaryKeywords: [...new Set(secondary)],
      searchIntentSummary:
        type === "transactional"
          ? `Commercial buyer comparison for "${kw}" reviewing real Amazon brands/models (${brands.slice(0, 3).join(", ")}).`
          : `Informational technical guide answering "${kw}" with exact measurements, tables, and real Amazon recommendations.`,
      title: fitTitle(title),
      metaDescription: fitMeta(meta),
      relatedClusterSlugs: [],
      amazonBrandsModels: brands,
      targetWords: type === "transactional" ? "1200-1800" : "900-1300",
      minWords: type === "transactional" ? 1100 : 850,
      requiresImage: isImg,
      uniqueVisualBrief: isImg ? imgBrief : null,
      _day1Pref: isImg || Boolean(day1Flag),
      seoStatus: "vault",
      releaseAt: "",
      status: "pending",
    };
  };
  for (const t of c.trans) allItems.push(buildEntry(t, "transactional"));
  for (const i of c.info) allItems.push(buildEntry(i, "informational"));
}

// Select exact 50 Day-1 "indexed" items respecting per-cluster targets (10,9,8,8,8,7)
// and including 100% of the 20 requiresImage: true items
const day1Items = [];
const vaultPools = new Map();

for (const c of RAW_BY_CLUSTER) {
  const cItems = allItems.filter((it) => it.cluster === c.id);
  const imgItems = cItems.filter((it) => it.requiresImage);
  const otherPrefTrans = cItems.filter((it) => !it.requiresImage && it.type === "transactional" && it._day1Pref);
  const prefInfo = cItems.filter((it) => it.type === "informational" && it._day1Pref);
  const restInfo = cItems.filter((it) => it.type === "informational" && !it._day1Pref);
  const restTrans = cItems.filter((it) => !it.requiresImage && it.type === "transactional" && !it._day1Pref);

  const chosen = [...imgItems, ...otherPrefTrans, ...prefInfo, ...restInfo, ...restTrans].slice(0, c.day1);
  const chosenSet = new Set(chosen.map((x) => x.slug));
  for (const ch of chosen) {
    ch.seoStatus = "indexed";
    ch.releaseAt = LAUNCH_DATE;
    day1Items.push(ch);
  }
  const remT = cItems.filter((x) => !chosenSet.has(x.slug) && x.type === "transactional");
  const remI = cItems.filter((x) => !chosenSet.has(x.slug) && x.type === "informational");
  vaultPools.set(c.id, { trans: remT, info: remI });
}

// Build 120-day drip schedule (2026-12-18 to 2027-04-16) -> 4 cycles of 30 days, 50/cycle
// Within each 30-day cycle: every 3rd day gets 1 item, other 2 days get 2 items => 10*1 + 20*2 = 50 items/month!
const dailySlots = [];
for (let dayOffset = 1; dayOffset <= 120; dayOffset++) {
  const inCycle = (dayOffset - 1) % 30;
  const count = inCycle % 3 === 2 ? 1 : 2;
  dailySlots.push({ date: addDays(LAUNCH_DATE, dayOffset), count, items: [] });
}
const totalSlots = dailySlots.reduce((a, b) => a + b.count, 0);
if (totalSlots !== 200) {
  throw new Error(`Expected 200 daily slots, got ${totalSlots}`);
}

// Round-Robin across clusters alternating transactional & informational, avoiding duplicate cluster on same day
const clusterIds = RAW_BY_CLUSTER.map((c) => c.id);
let rrCluster = 0;
let wantType = "transactional";
const vaultItemsOrdered = [];

function pickNextVault(usedClustersToday, preferredType) {
  // Pass 1: match preferredType & unused cluster
  for (let i = 0; i < clusterIds.length; i++) {
    const cid = clusterIds[(rrCluster + i) % clusterIds.length];
    if (usedClustersToday.has(cid)) continue;
    const pool = vaultPools.get(cid);
    const arr = preferredType === "transactional" ? pool.trans : pool.info;
    if (arr.length > 0) {
      rrCluster = (rrCluster + i + 1) % clusterIds.length;
      return arr.shift();
    }
  }
  // Pass 2: other type & unused cluster
  const otherType = preferredType === "transactional" ? "informational" : "transactional";
  for (let i = 0; i < clusterIds.length; i++) {
    const cid = clusterIds[(rrCluster + i) % clusterIds.length];
    if (usedClustersToday.has(cid)) continue;
    const pool = vaultPools.get(cid);
    const arr = otherType === "transactional" ? pool.trans : pool.info;
    if (arr.length > 0) {
      rrCluster = (rrCluster + i + 1) % clusterIds.length;
      return arr.shift();
    }
  }
  // Pass 3: any remaining (only at very end of 120 days if one cluster has surplus)
  for (const cid of clusterIds) {
    const pool = vaultPools.get(cid);
    if (pool.trans.length > 0) return pool.trans.shift();
    if (pool.info.length > 0) return pool.info.shift();
  }
  return null;
}

for (const slot of dailySlots) {
  const usedToday = new Set();
  for (let k = 0; k < slot.count; k++) {
    const picked = pickNextVault(usedToday, wantType);
    if (!picked) break;
    picked.seoStatus = "vault";
    picked.releaseAt = slot.date;
    usedToday.add(picked.cluster);
    slot.items.push(picked);
    vaultItemsOrdered.push(picked);
    wantType = wantType === "transactional" ? "informational" : "transactional";
  }
}

// Order final plan:
// 1..20: Day-1 requiresImage: true transactional
// 21..50: Remaining Day-1 indexed items
// 51..250: Vault items in chronological releaseAt order
day1Items.sort((a, b) => {
  if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
  if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
  return a.cluster.localeCompare(b.cluster) || a.slug.localeCompare(b.slug);
});

const finalPlan = [...day1Items, ...vaultItemsOrdered].map((it, idx) => {
  const copy = { id: idx + 1, ...it };
  delete copy._day1Pref;
  return copy;
});

// Populate relatedClusterSlugs strictly with target.releaseAt <= source.releaseAt
for (const item of finalPlan) {
  const sameClusterEligible = finalPlan.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Mix complementary type (info <-> trans) first
  sameClusterEligible.sort((a, b) => {
    const aDiff = a.type !== item.type ? 0 : 1;
    const bDiff = b.type !== item.type ? 0 : 1;
    if (aDiff !== bDiff) return aDiff - bDiff;
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const chosen = sameClusterEligible.slice(0, 4).map((x) => x.slug);
  // Rotate slightly so not every item links to the exact same 4
  if (sameClusterEligible.length > 6) {
    const extra = sameClusterEligible[(item.id * 3) % sameClusterEligible.length];
    if (extra && !chosen.includes(extra.slug)) chosen[3] = extra.slug;
  }
  item.relatedClusterSlugs = chosen;
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const lines = [
  "[",
  ...finalPlan.map((it, i) => `  ${JSON.stringify(it)}${i < finalPlan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");
console.log(`\nWrote ${finalPlan.length} items to data/seo-plan.json (Day-1: ${day1Items.length}, Vault: ${vaultItemsOrdered.length}, Images: ${finalPlan.filter((x) => x.requiresImage).length})`);
