#!/usr/bin/env node
/**
 * Validates written articles in src/content/articles/, syncs status="completed" in data/seo-plan.json,
 * enforces word-count & anti-cliché gates, fixes computed wordCount/readTime, and rebuilds data/article-index.json.
 *
 * Usage:
 *   node scripts/validate-articles.mjs              # validate all existing files & rebuild index
 *   node scripts/validate-articles.mjs slug1 slug2  # validate specific slugs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

const BANNED_CLICHES = [
  /in today['’]s fast-paced world/i,
  /\bdelve into\b/i,
  /whether you['’]re a seasoned pro or a beginner/i,
  /\bin conclusion\b/i,
];

function countWords(article) {
  const parts = [
    article.title,
    article.metaDescription,
    article.directAnswer,
  ];
  if (article.comparisonTable) {
    parts.push(...(article.comparisonTable.headers || []));
    for (const r of article.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of article.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of article.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (article.buyersGuide) {
    parts.push(article.buyersGuide.heading, ...(article.buyersGuide.paragraphs || []));
  }
  for (const f of article.faqs || []) {
    parts.push(f.question, f.answer);
  }
  const text = parts.filter(Boolean).join(" ");
  return {
    words: text.trim().split(/\s+/).filter(Boolean).length,
    text,
  };
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const bySlug = new Map(plan.map((p) => [p.slug, p]));
const filterSlugs = process.argv.slice(2).filter((a) => !a.startsWith("--"));

const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const targetSlugs = filterSlugs.length > 0 ? filterSlugs : files.map((f) => f.replace(/\.json$/, ""));
const failures = [];
let passed = 0;

for (const slug of targetSlugs) {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  const item = bySlug.get(slug);
  if (!item) {
    failures.push(`${slug}: not found in data/seo-plan.json`);
    continue;
  }
  if (!fs.existsSync(filePath)) {
    failures.push(`${slug}: missing JSON file on disk`);
    continue;
  }
  let art;
  try {
    art = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (err) {
    failures.push(`${slug}: invalid JSON (${err.message})`);
    continue;
  }

  // Enforce plan-aligned metadata strictly
  art.id = item.id;
  art.slug = item.slug;
  art.type = item.type;
  art.cluster = item.cluster;
  art.primaryKeyword = item.primaryKeyword;
  art.seoStatus = item.seoStatus;
  art.releaseAt = item.releaseAt;
  art.publishedAt = item.releaseAt;
  art.updatedAt = item.releaseAt;
  art.requiresImage = item.requiresImage;
  if (!item.requiresImage) {
    art.image = null;
    art.imageAlt = null;
    art.imageWidth = null;
    art.imageHeight = null;
  }

  // Sanitize relatedSlugs to guarantee releaseAt <= item.releaseAt
  const validRelated = (Array.isArray(art.relatedSlugs) && art.relatedSlugs.length > 0
    ? art.relatedSlugs
    : item.relatedClusterSlugs || []
  ).filter((rs) => {
    const t = bySlug.get(rs);
    return t && rs !== slug && t.releaseAt <= item.releaseAt;
  });
  art.relatedSlugs = validRelated.length > 0 ? validRelated : (item.relatedClusterSlugs || []);

  const { words, text } = countWords(art);
  art.wordCount = words;
  art.readTime = `${Math.max(4, Math.ceil(words / 220))} min read`;

  const itemErrs = [];
  const minW = item.type === "transactional" ? 1100 : 850;
  if (words < minW) itemErrs.push(`wordCount=${words} < min ${minW}`);
  if (!art.directAnswer || art.directAnswer.split(/\s+/).length < 20) itemErrs.push("weak directAnswer");
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) itemErrs.push("needs >=3 FAQs");

  for (const rx of BANNED_CLICHES) {
    if (rx.test(text)) itemErrs.push(`contains banned AI cliché (${rx.source})`);
  }

  if (item.type === "transactional") {
    if (!Array.isArray(art.products) || art.products.length < 4) {
      itemErrs.push(`transactional needs >=4 real products (got ${art.products?.length || 0})`);
    }
    if (!art.comparisonTable || !Array.isArray(art.comparisonTable.rows) || art.comparisonTable.rows.length < 4) {
      itemErrs.push("transactional needs comparisonTable with >=4 rows");
    }
  } else {
    const hasTable = (art.sections || []).some((s) => s.table && Array.isArray(s.table.rows) && s.table.rows.length > 0);
    if (!hasTable) itemErrs.push("informational needs >=1 structured HTML table in sections");
  }

  if (itemErrs.length > 0) {
    failures.push(`${slug} (${item.type}, ${words}w): ${itemErrs.join("; ")}`);
    item.status = "pending";
  } else {
    passed++;
    item.status = "completed";
    fs.writeFileSync(filePath, JSON.stringify(art, null, 2) + "\n", "utf8");
  }
}

// Save updated seo-plan.json (1 object per line)
const planLines = [
  "[",
  ...plan.map((it, i) => `  ${JSON.stringify(it)}${i < plan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, planLines.join("\n") + "\n", "utf8");

// Rebuild lightweight article-index.json
const allFiles = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];
const indexEntries = [];
for (const f of allFiles) {
  try {
    const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
    let hasValidImg = false;
    if (a.type === "transactional" && a.requiresImage && a.image) {
      const abs = path.join(PUBLIC_DIR, a.image.replace(/^\/+/, ""));
      if (fs.existsSync(abs) && fs.statSync(abs).size < MAX_IMAGE_BYTES) hasValidImg = true;
    }
    indexEntries.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: a.wordCount,
      requiresImage: hasValidImg,
      image: hasValidImg ? a.image : null,
      imageWidth: hasValidImg ? a.imageWidth || 840 : null,
      imageHeight: hasValidImg ? a.imageHeight || 560 : null,
      imageAlt: hasValidImg ? a.imageAlt || a.title : null,
      readTime: a.readTime,
      seoStatus: a.seoStatus,
      releaseAt: a.releaseAt,
      publishedAt: a.publishedAt,
      updatedAt: a.updatedAt,
    });
  } catch {
    // skip
  }
}
fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries), "utf8");

const totalCompleted = plan.filter((p) => p.status === "completed").length;
console.log(`Validated ${targetSlugs.length} slugs -> PASSED: ${passed}, FAILED: ${failures.length}. Overall plan completed: ${totalCompleted}/${plan.length}. Index entries: ${indexEntries.length}.`);
if (failures.length > 0) {
  console.error("\nFAILURES:");
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}
