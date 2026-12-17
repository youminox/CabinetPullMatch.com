"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_NAME } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#13110e]/95 text-[#f2efe9] backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#f5f1e6]">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c89b54]/50 bg-[#1e1913] font-mono text-xs font-bold text-[#e5c68f]">
            CC
          </span>
          <span>
            {SITE_NAME}
            <span className="text-[#c89b54]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-xs font-semibold text-[#d6d0c4] lg:flex" aria-label="Main navigation">
          <Link href="/#matcher" className="transition-colors hover:text-[#e5c68f]">
            Hole Matcher
          </Link>
          <Link href="/#budget-calculator" className="transition-colors hover:text-[#e5c68f]">
            Budget Calculator
          </Link>
          <Link href="/pulls-and-hole-centers/" className="transition-colors hover:text-[#e5c68f]">
            Pulls
          </Link>
          <Link href="/knobs-finishes-and-styles/" className="transition-colors hover:text-[#e5c68f]">
            Knobs &amp; Finishes
          </Link>
          <Link href="/cabinet-hinges-and-overlays/" className="transition-colors hover:text-[#e5c68f]">
            Hinges
          </Link>
          <Link href="/drawer-slides-and-glides/" className="transition-colors hover:text-[#e5c68f]">
            Drawer Slides
          </Link>
          <Link href="/drilling-jigs-and-tools/" className="transition-colors hover:text-[#e5c68f]">
            Jigs &amp; Tools
          </Link>
          <Link href="/guides/" className="transition-colors hover:text-[#e5c68f]">
            All Guides
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/#budget-calculator" className="btn btn-brass px-4 py-2 text-xs">
            Estimate Kitchen →
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-[#f5f1e6] lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? "Close ✕" : "Menu ☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#181410] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#e8e3d9]">
            <Link href="/#matcher" onClick={() => setOpen(false)} className="text-[#e5c68f]">
              Interactive Hole-Center Matcher
            </Link>
            <Link href="/#budget-calculator" onClick={() => setOpen(false)} className="text-[#e5c68f]">
              Kitchen Budget Calculator
            </Link>
            <div className="my-1 border-t border-white/10" />
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                onClick={() => setOpen(false)}
                className="hover:text-[#e5c68f]"
              >
                {c.shortName}
              </Link>
            ))}
            <Link href="/guides/" onClick={() => setOpen(false)} className="hover:text-[#e5c68f]">
              All Published Guides
            </Link>
            <Link href="/about/" onClick={() => setOpen(false)} className="text-xs text-[#a8a29e]">
              About &amp; Testing Methodology
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
