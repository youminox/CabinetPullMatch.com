import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <div className="mx-auto max-w-md">
        <span className="eyebrow">404 · Page Not Found</span>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#181614]">
          That hardware guide wasn&apos;t found.
        </h1>
        <p className="mt-3 text-sm text-[#57534e]">
          The URL may have moved or hasn&apos;t been published yet. Jump back to the interactive
          Hole-Center Matcher or browse all live guides.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn btn-dark text-xs">
            Back to Home
          </Link>
          <Link href="/guides/" className="btn btn-ghost text-xs">
            Browse Guides
          </Link>
        </div>
      </div>
    </section>
  );
}
