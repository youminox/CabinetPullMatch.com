export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  bestFor: string;
  centerToCenter?: string;
  material?: string;
  finish?: string;
  priceRange?: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
}

export interface ArticleSection {
  id?: string;
  heading: string;
  level?: 2 | 3;
  paragraphs?: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  table?: ArticleTable;
}

export interface HardwareSpecBadge {
  holeCenter?: string;
  screwThread?: string;
  material?: string;
  overlayOrLoad?: string;
  bestFit?: string;
}

export type SeoStatus = "indexed" | "vault";

export interface ArticleData {
  id?: number | string;
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntentSummary?: string;
  amazonBrandsModels?: string[];
  specBadge?: HardwareSpecBadge;
  seoStatus: SeoStatus;
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  requiresImage: boolean;
  image: string | null;
  imageAlt: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleCardDTO {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  wordCount: number;
  requiresImage: boolean;
  image: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  imageAlt: string | null;
  readTime: string;
  seoStatus: SeoStatus;
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}
