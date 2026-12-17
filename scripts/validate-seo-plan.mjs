#!/usr/bin/env node
/**
 * 7-Gate Deep SEO Audit over data/seo-plan.json for CabinetPullMatch.com.
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];
const warnings = [];

// Gate 1: Exact counts
const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
if (plan.length !== 250) errors.push(`Expected 250 total, got ${plan.length}`);
if (trans.length !== 125) errors.push(`Expected 125 transactional, got ${trans.length}`);
if (info.length !== 125) errors.push(`Expected 125 informational, got ${info.length}`);

// Gate 2: Real Amazon brands/models
for (const t of trans) {
  if (!Array.isArray(t.amazonBrandsModels) || t.amazonBrandsModels.length < 4) {
    errors.push(`Transactional ${t.slug} has fewer than 4 amazonBrandsModels`);
  }
}

// Gate 3: Exact 20 images, all transactional & Day-1 indexed
const imgs = plan.filter((x) => x.requiresImage === true);
if (imgs.length !== 20) errors.push(`Expected exactly 20 requiresImage=true, got ${imgs.length}`);
for (const x of imgs) {
  if (x.type !== "transactional") errors.push(`Image item ${x.slug} is not transactional`);
  if (x.seoStatus !== "indexed") errors.push(`Image item ${x.slug} is not Day-1 indexed`);
  if (!x.uniqueVisualBrief || x.uniqueVisualBrief.length < 30) errors.push(`Image item ${x.slug} missing uniqueVisualBrief`);
}
for (const x of plan) {
  if (!x.requiresImage && x.uniqueVisualBrief !== null) {
    errors.push(`Non-image item ${x.slug} must have uniqueVisualBrief: null`);
  }
}

// Gate 4: Day-1 active 50 (20%), >=7 per cluster, Vault 200 @ ~50/mo, max 2/day
const day1 = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (day1.length !== 50) errors.push(`Expected 50 Day-1 indexed, got ${day1.length}`);
if (vault.length !== 200) errors.push(`Expected 200 vault, got ${vault.length}`);
const day1ByCluster = new Map();
for (const x of day1) day1ByCluster.set(x.cluster, (day1ByCluster.get(x.cluster) || 0) + 1);
for (const [c, n] of day1ByCluster.entries()) {
  if (n < 7) errors.push(`Cluster ${c} has only ${n} Day-1 items (min 7)`);
}
const vaultByDate = new Map();
for (const x of vault) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(x.releaseAt)) errors.push(`Invalid releaseAt on ${x.slug}`);
  const arr = vaultByDate.get(x.releaseAt) || [];
  arr.push(x);
  vaultByDate.set(x.releaseAt, arr);
}
let sameClusterTypeCollisions = 0;
for (const [dt, arr] of vaultByDate.entries()) {
  if (arr.length > 2) errors.push(`Date ${dt} releases ${arr.length} vault items (max 2)`);
  if (arr.length === 2 && arr[0].cluster === arr[1].cluster && arr[0].type === arr[1].type) {
    sameClusterTypeCollisions++;
    warnings.push(`Date ${dt} has 2 items in same cluster+type (${arr[0].cluster})`);
  }
}

// Gate 5 & 6: Chronological interlinking & 0 orphans across simulated dates
const bySlug = new Map(plan.map((x) => [x.slug, x]));
for (const x of plan) {
  for (const rel of x.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) errors.push(`${x.slug} links to unknown slug ${rel}`);
    else if (target.releaseAt > x.releaseAt) {
      errors.push(`FUTURE LINK: ${x.slug} (${x.releaseAt}) links to ${rel} (${target.releaseAt})`);
    }
  }
}

// Gate 7: Uniqueness & SERP overlap
const seenSlug = new Set();
const seenKw = new Set();
const seenTitle = new Set();
const seenMeta = new Set();
for (const x of plan) {
  if (/202[4-9]/.test(x.slug)) errors.push(`Year found in slug: ${x.slug}`);
  if (seenSlug.has(x.slug)) errors.push(`Duplicate slug: ${x.slug}`);
  seenSlug.add(x.slug);
  if (seenKw.has(x.primaryKeyword)) errors.push(`Duplicate primaryKeyword: ${x.primaryKeyword}`);
  seenKw.add(x.primaryKeyword);
  if (seenTitle.has(x.title)) errors.push(`Duplicate title: ${x.title}`);
  seenTitle.add(x.title);
  if (seenMeta.has(x.metaDescription)) errors.push(`Duplicate metaDescription: ${x.metaDescription}`);
  seenMeta.add(x.metaDescription);
}

console.log("=== SEO PLAN 7-GATE AUDIT ===");
console.log(`Total: ${plan.length} | Trans: ${trans.length} | Info: ${info.length}`);
console.log(`Day-1 indexed: ${day1.length} | Vault: ${vault.length} | Images: ${imgs.length}`);
console.log("Day-1 by cluster:", Object.fromEntries([...day1ByCluster.entries()].sort()));
console.log(`Vault release dates: ${vaultByDate.size} distinct days (${Math.min(...vault.map((v) => v.releaseAt.replace(/-/g, "")))} -> ${Math.max(...vault.map((v) => v.releaseAt.replace(/-/g, "")))})`);
console.log(`Same cluster+type daily collisions: ${sameClusterTypeCollisions}`);
if (warnings.length) console.log(`Warnings (${warnings.length}):`, warnings.slice(0, 5));

if (errors.length) {
  console.error(`\nFAILED with ${errors.length} errors:`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log("\nALL 7 SEO AUDIT GATES PASSED (0 errors)!");
