import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { ArticleCardDTO, ArticleData, SeoStatus } from "@/lib/types";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_FILE = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

export function getTodayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/**
 * Evaluates whether an article is currently published & indexable.
 * - Day-1 "indexed" articles are always published.
 * - Scheduled "vault" articles unlock automatically once todayIso >= releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 */
export function isArticlePublished(
  article: { seoStatus?: SeoStatus; releaseAt?: string },
  now: Date | string = new Date()
): boolean {
  const todayIso = typeof now === "string" ? now.slice(0, 10) : getTodayIso(now);
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

function hasValidLocalWebp(imgPath?: string | null): boolean {
  if (!imgPath || typeof imgPath !== "string") return false;
  const clean = imgPath.replace(/^\/+/, "");
  const abs = path.join(PUBLIC_DIR, clean);
  if (!fs.existsSync(abs)) return false;
  try {
    const stat = fs.statSync(abs);
    return stat.size > 0 && stat.size < MAX_IMAGE_BYTES;
  } catch {
    return false;
  }
}

let cachedRawIndex: ArticleCardDTO[] | null = null;

function normalizeIndexEntry(a: ArticleCardDTO): ArticleCardDTO {
  const validImage =
    a.type === "transactional" && a.requiresImage && hasValidLocalWebp(a.image)
      ? a.image
      : null;
  const releaseAt = a.releaseAt || a.publishedAt || "2026-12-17";
  return {
    slug: a.slug,
    type: a.type,
    cluster: a.cluster,
    title: a.title,
    metaDescription: a.metaDescription,
    primaryKeyword: a.primaryKeyword || a.title,
    wordCount: a.wordCount || 0,
    requiresImage: Boolean(a.requiresImage && validImage),
    image: validImage,
    imageWidth: validImage ? a.imageWidth || 840 : null,
    imageHeight: validImage ? a.imageHeight || 560 : null,
    imageAlt: validImage ? a.imageAlt || a.title : null,
    readTime: a.readTime || `${Math.max(4, Math.ceil((a.wordCount || 900) / 220))} min read`,
    seoStatus: a.seoStatus === "vault" ? "vault" : "indexed",
    releaseAt,
    publishedAt: a.publishedAt || releaseAt,
    updatedAt: a.updatedAt || releaseAt,
  };
}

export function getAllArticleIndex(): ArticleCardDTO[] {
  if (cachedRawIndex) return cachedRawIndex;

  if (fs.existsSync(INDEX_FILE)) {
    try {
      const raw = JSON.parse(fs.readFileSync(INDEX_FILE, "utf8")) as ArticleCardDTO[];
      if (Array.isArray(raw) && raw.length > 0) {
        cachedRawIndex = raw.map(normalizeIndexEntry);
        return cachedRawIndex;
      }
    } catch {
      // fall through to filesystem scan
    }
  }

  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();
  const entries: ArticleCardDTO[] = [];
  for (const f of files) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8")) as ArticleData;
      entries.push(normalizeIndexEntry(a));
    } catch {
      // skip invalid file
    }
  }
  cachedRawIndex = entries;
  return entries;
}

export function getPublishedArticleIndex(now: Date | string = new Date()): ArticleCardDTO[] {
  return getAllArticleIndex().filter((a) => isArticlePublished(a, now));
}

export function getAllRenderableSlugs(): string[] {
  const idx = getAllArticleIndex();
  if (idx.length > 0) return idx.map((a) => a.slug);
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

export function getArticleBySlug(slug: string): ArticleData | null {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null;
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
    const validImage =
      parsed.type === "transactional" && parsed.requiresImage && hasValidLocalWebp(parsed.image)
        ? parsed.image
        : null;
    const releaseAt = parsed.releaseAt || parsed.publishedAt || "2026-12-17";
    return {
      ...parsed,
      seoStatus: parsed.seoStatus === "vault" ? "vault" : "indexed",
      releaseAt,
      publishedAt: parsed.publishedAt || releaseAt,
      updatedAt: parsed.updatedAt || releaseAt,
      requiresImage: Boolean(parsed.requiresImage && validImage),
      image: validImage,
      imageWidth: validImage ? parsed.imageWidth || 840 : null,
      imageHeight: validImage ? parsed.imageHeight || 560 : null,
      imageAlt: validImage ? parsed.imageAlt || parsed.title : null,
    };
  } catch {
    return null;
  }
}

/**
 * STRICT RULE: Returns ONLY currently published transactional articles that have a verified local <100 KB .webp photo.
 */
export function getFeaturedTransactionalArticlesWithImages(
  limit = 20,
  now: Date | string = new Date()
): ArticleCardDTO[] {
  return getPublishedArticleIndex(now)
    .filter((a) => a.type === "transactional" && a.requiresImage && Boolean(a.image))
    .slice(0, limit);
}

export function getFeaturedInformationalArticles(
  limit = 6,
  now: Date | string = new Date()
): ArticleCardDTO[] {
  return getPublishedArticleIndex(now)
    .filter((a) => a.type === "informational")
    .slice(0, limit);
}

export function getPublishedArticlesByCluster(
  clusterId: string,
  now: Date | string = new Date()
): ArticleCardDTO[] {
  return getPublishedArticleIndex(now)
    .filter((a) => a.cluster === clusterId)
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
      if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
      return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
    });
}

/**
 * Dynamic interlinking: returns ONLY currently published articles (0 links to future noindex vault URLs).
 */
export function getRelatedPublishedArticles(
  article: { slug: string; cluster: string; type: string; relatedSlugs?: string[] },
  limit = 6,
  now: Date | string = new Date()
): ArticleCardDTO[] {
  const published = getPublishedArticleIndex(now);
  const bySlug = new Map(published.map((a) => [a.slug, a]));
  const picked: ArticleCardDTO[] = [];
  const seen = new Set<string>([article.slug]);

  if (Array.isArray(article.relatedSlugs)) {
    for (const s of article.relatedSlugs) {
      const candidate = bySlug.get(s);
      if (candidate && !seen.has(candidate.slug)) {
        picked.push(candidate);
        seen.add(candidate.slug);
        if (picked.length >= limit) return picked;
      }
    }
  }

  const sameCluster = published.filter((a) => a.cluster === article.cluster && !seen.has(a.slug));
  // Prefer mixing complementary funnel type (transactional <-> informational)
  sameCluster.sort((a, b) => {
    const aDiff = a.type !== article.type ? 0 : 1;
    const bDiff = b.type !== article.type ? 0 : 1;
    if (aDiff !== bDiff) return aDiff - bDiff;
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return a.slug.localeCompare(b.slug);
  });

  for (const c of sameCluster) {
    picked.push(c);
    seen.add(c.slug);
    if (picked.length >= limit) return picked;
  }

  // Fallback across other published flagship articles if cluster has fewer than limit
  for (const c of published) {
    if (!seen.has(c.slug) && c.requiresImage) {
      picked.push(c);
      seen.add(c.slug);
      if (picked.length >= limit) return picked;
    }
  }
  return picked;
}
