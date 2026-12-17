import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#dfd8cc] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#13110e] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#e5c68f]">
          {product.badge}
        </span>
        <span className="font-mono text-xs font-semibold text-[#57534e]">
          {product.estimatedPrice}
        </span>
      </div>
      <h3 className={`mt-3 font-display font-bold text-[#181614] ${compact ? "text-base" : "text-lg"}`}>
        {product.title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">{product.subtitle}</p>
      {!compact && (
        <ul className="mt-3 space-y-1.5 text-xs text-[#292524]">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c89b54]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#ece7df] pt-3">
        <span className="font-mono text-[10px] text-[#78716c]">
          {product.brand} · {product.model}
        </span>
        <AmazonButton target={product} label={product.ctaLabel} className="btn btn-amazon px-4 py-2 text-xs" />
      </div>
    </div>
  );
}
