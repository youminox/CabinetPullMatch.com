"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { STACK_UPDATE_EVENT } from "@/lib/chat-constants";

type WideMode = "one" | "two";
type HingeMode = "none" | "half" | "full";
type SlideMode = "none" | "side" | "under";
type JigMode = "none" | "kreg" | "king" | "tp1934";

const JIG_PRICES: Record<JigMode, { label: string; cost: number; queryUS: string; queryES: string }> = {
  none: { label: "No Jig Needed", cost: 0, queryUS: "", queryES: "" },
  kreg: {
    label: "Kreg KHI-PULL-PRO Jig",
    cost: 44,
    queryUS: "Kreg KHI-PULL-PRO cabinet hardware jig pro",
    queryES: "Kreg plantilla perforacion tiradores muebles",
  },
  king: {
    label: "King&Charles Aluminum Jig",
    cost: 29,
    queryUS: "King and Charles aluminum cabinet hardware jig",
    queryES: "plantilla aluminio perforacion tiradores cocina",
  },
  tp1934: {
    label: "True Position TP-1934 Pro",
    cost: 209,
    queryUS: "True Position Tools TP-1934 cabinet hardware jig",
    queryES: "plantilla profesional aluminio instalacion tiradores",
  },
};

export default function KitchenBudgetCalculator() {
  const [upperDoors, setUpperDoors] = useState(14);
  const [lowerDoors, setLowerDoors] = useState(10);
  const [stdDrawers, setStdDrawers] = useState(8);
  const [wideDrawers, setWideDrawers] = useState(4);
  const [wideMode, setWideMode] = useState<WideMode>("one");
  const [pantryDoors, setPantryDoors] = useState(2);
  const [appliancePanels, setAppliancePanels] = useState(0);
  const [hingeMode, setHingeMode] = useState<HingeMode>("none");
  const [slideMode, setSlideMode] = useState<SlideMode>("none");
  const [jigMode, setJigMode] = useState<JigMode>("kreg");
  const [addSpare, setAddSpare] = useState(true);
  const [stackBanner, setStackBanner] = useState<string[] | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ keys: string[]; labels: string[] }>).detail;
      if (!detail) return;
      setStackBanner(detail.labels || []);
      if (detail.keys.includes("hinges") && hingeMode === "none") setHingeMode("half");
      if (detail.keys.includes("slides") && slideMode === "none") setSlideMode("under");
      if (detail.keys.includes("jig") && jigMode === "none") setJigMode("kreg");
      if (detail.keys.includes("appliances") && appliancePanels === 0) setAppliancePanels(2);
    };
    window.addEventListener(STACK_UPDATE_EVENT, handler);
    return () => window.removeEventListener(STACK_UPDATE_EVENT, handler);
  }, [hingeMode, slideMode, jigMode, appliancePanels]);

  const calc = useMemo(() => {
    const baseKnobsOrDoorPulls = upperDoors + lowerDoors + pantryDoors;
    const baseStdPulls = stdDrawers + (wideMode === "two" ? wideDrawers * 2 : 0);
    const baseWidePulls = wideMode === "one" ? wideDrawers : 0;

    const factor = addSpare ? 1.1 : 1;
    const doorPieces = Math.ceil(baseKnobsOrDoorPulls * factor);
    const stdPullPieces = Math.ceil(baseStdPulls * factor);
    const widePullPieces = Math.ceil(baseWidePulls * factor);
    const totalDecorative = doorPieces + stdPullPieces + widePullPieces;

    const rawHinges =
      hingeMode === "none" ? 0 : (upperDoors + lowerDoors) * 2 + pantryDoors * 3;
    const totalHinges = Math.ceil(rawHinges * (addSpare ? 1.05 : 1));
    const totalSlidePairs = slideMode === "none" ? 0 : stdDrawers + wideDrawers;
    const jig = JIG_PRICES[jigMode];

    const hingeUnitBudget = hingeMode === "none" ? 0 : 2.1;
    const hingeUnitMid = hingeMode === "none" ? 0 : 5.4;
    const hingeUnitPro = hingeMode === "none" ? 0 : 7.2;

    const slideUnitBudget = slideMode === "none" ? 0 : slideMode === "side" ? 13 : 24;
    const slideUnitMid = slideMode === "none" ? 0 : slideMode === "side" ? 26 : 36;
    const slideUnitPro = slideMode === "none" ? 0 : slideMode === "side" ? 38 : 49;

    const tiers = [
      {
        id: "budget",
        name: "Tier 1 · Smart Multi-Pack Value",
        brands: "Ravinte / Cosmas / Probrico",
        note: "Single-batch 10–30 packs — best for rentals, flips & under-$100 refreshes.",
        doorCost: doorPieces * 1.45,
        pullCost: stdPullPieces * 1.75 + widePullPieces * 4.2,
        applianceCost: appliancePanels * 24,
        hingeCost: totalHinges * hingeUnitBudget,
        slideCost: totalSlidePairs * slideUnitBudget,
        jigCost: jig.cost,
        queryUS: "Ravinte 30 pack cabinet pulls matte black brushed brass",
        queryES: "Ravinte pack 30 tiradores cocina negro mate",
      },
      {
        id: "mid",
        name: "Tier 2 · Designer Finish Standard",
        brands: "Amerock / Franklin Brass / Asidrama / Goldenwarm",
        note: "Solid zinc weight, Delta Champagne Bronze finish match & lifetime warranties.",
        doorCost: doorPieces * 4.1,
        pullCost: stdPullPieces * 5.8 + widePullPieces * 11.5,
        applianceCost: appliancePanels * 48,
        hingeCost: totalHinges * hingeUnitMid,
        slideCost: totalSlidePairs * slideUnitMid,
        jigCost: jig.cost,
        queryUS: "Amerock Stature Asidrama 10 pack cabinet pulls golden champagne",
        queryES: "Amerock tiradores mueble cocina laton cepillado pack",
      },
      {
        id: "pro",
        name: "Tier 3 · Architectural Solid Metal + Blum/Accuride",
        brands: "Hickory Hardware / Top Knobs + Blum BLUMOTION",
        note: "Heirloom solid brass/metal heft paired with Austrian soft-close mechanics.",
        doorCost: doorPieces * 9.5,
        pullCost: stdPullPieces * 13.5 + widePullPieces * 24,
        applianceCost: appliancePanels * 78,
        hingeCost: totalHinges * hingeUnitPro,
        slideCost: totalSlidePairs * slideUnitPro,
        jigCost: jig.cost,
        queryUS: "Hickory Hardware Top Knobs cabinet pulls Blum soft close hinges",
        queryES: "Blum bisagras cierre suave guias ocultas Tandem",
      },
    ].map((t) => ({
      ...t,
      total: Math.round(
        t.doorCost + t.pullCost + t.applianceCost + t.hingeCost + t.slideCost + t.jigCost
      ),
    }));

    return {
      doorPieces,
      stdPullPieces,
      widePullPieces,
      totalDecorative,
      totalHinges,
      totalSlidePairs,
      jig,
      tiers,
    };
  }, [
    upperDoors,
    lowerDoors,
    stdDrawers,
    wideDrawers,
    wideMode,
    pantryDoors,
    appliancePanels,
    hingeMode,
    slideMode,
    jigMode,
    addSpare,
  ]);

  function copyReceipt() {
    const lines = [
      "CABINETPULLMATCH.COM — KITCHEN HARDWARE SHOPPING LIST",
      `-----------------------------------------------------`,
      `Door Knobs / Pulls:        ${calc.doorPieces} pcs (1" #8-32 screws)`,
      `Standard Drawer Pulls:     ${calc.stdPullPieces} pcs (1-1/2"–1-3/4" #8-32)`,
      calc.widePullPieces > 0 ? `Wide Pot Drawer Pulls:     ${calc.widePullPieces} pcs (8"–10" CC)` : null,
      appliancePanels > 0 ? `Heavy Appliance Pulls:     ${appliancePanels} pcs (12"–18" CC)` : null,
      calc.totalHinges > 0 ? `Soft-Close Hinges:         ${calc.totalHinges} hinges (${hingeMode})` : null,
      calc.totalSlidePairs > 0 ? `Drawer Slide Pairs:        ${calc.totalSlidePairs} pairs (${slideMode})` : null,
      calc.jig.cost > 0 ? `Drilling Template:         1 × ${calc.jig.label}` : null,
      `10% Same-Batch Overage:    ${addSpare ? "INCLUDED" : "NOT INCLUDED"}`,
      `-----------------------------------------------------`,
      `Tier 1 (Ravinte/Cosmas):   ~$${calc.tiers[0].total} USD`,
      `Tier 2 (Amerock/Asidrama): ~$${calc.tiers[1].total} USD`,
      `Tier 3 (Hickory/Blum Pro): ~$${calc.tiers[2].total} USD`,
    ]
      .filter(Boolean)
      .join("\n");
    navigator.clipboard?.writeText(lines).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  }

  return (
    <section id="budget-calculator" className="wrap py-16">
      <div className="mb-8">
        <span className="eyebrow">Interactive Tool 02 · Whole-Kitchen Estimator</span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
          Kitchen Cabinet Hardware Budget Calculator
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#57534e]">
          Count your doors, standard drawers, wide pot drawers, hinges, and slides. Instantly compare
          3 real Amazon pricing tiers and export a Chef-Stack shopping receipt with the professional
          +10% single-batch spare rule.
        </p>
        {stackBanner && stackBanner.length > 0 && (
          <div className="mt-3 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#c89b54]/50 bg-[#f5f1e6] px-4 py-1.5 font-mono text-[11px] font-semibold text-[#181614]">
            <span>Loaded from your Hero Stack:</span>
            <span className="text-[#9e7332]">{stackBanner.join(" · ")}</span>
          </div>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        {/* Inputs */}
        <div className="rounded-3xl border border-[#e5e0d8] bg-white p-6 shadow-sm sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Upper Doors", val: upperDoors, set: setUpperDoors, max: 60 },
              { label: "Lower Base Doors", val: lowerDoors, set: setLowerDoors, max: 60 },
              { label: 'Std Drawers (<24")', val: stdDrawers, set: setStdDrawers, max: 40 },
              { label: 'Wide Drawers (24"+)', val: wideDrawers, set: setWideDrawers, max: 20 },
              { label: "Tall Pantry Doors", val: pantryDoors, set: setPantryDoors, max: 12 },
              { label: "Appliance Panels", val: appliancePanels, set: setAppliancePanels, max: 6 },
            ].map((field) => (
              <label key={field.label} className="rounded-2xl border border-[#e5e0d8] bg-[#faf8f5] p-3.5">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#57534e]">
                  {field.label}
                </span>
                <input
                  type="number"
                  min={0}
                  max={field.max}
                  value={field.val}
                  onChange={(e) => field.set(Math.max(0, Math.min(field.max, Number(e.target.value) || 0)))}
                  className="mt-1.5 w-full rounded-lg border border-[#d6cfc4] bg-white px-2.5 py-1.5 font-display text-lg font-extrabold text-[#181614]"
                />
              </label>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#57534e]">
                Wide Pot Drawer Hardware Layout
              </span>
              <select
                value={wideMode}
                onChange={(e) => setWideMode(e.target.value as WideMode)}
                className="mt-1 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-xs font-semibold text-[#181614]"
              >
                <option value="one">1 Oversized Pull (8&Prime;–10&Prime; CC) per drawer</option>
                <option value="two">2 Standard Pulls (5&Prime; CC) per drawer</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#57534e]">
                Replace Cabinet Hinges?
              </span>
              <select
                value={hingeMode}
                onChange={(e) => setHingeMode(e.target.value as HingeMode)}
                className="mt-1 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-xs font-semibold text-[#181614]"
              >
                <option value="none">Keep existing hinges ($0)</option>
                <option value="half">1/2&Prime; Overlay Face-Frame Soft-Close</option>
                <option value="full">Full-Overlay 35mm Frameless Euro Soft-Close</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#57534e]">
                Replace Drawer Slides?
              </span>
              <select
                value={slideMode}
                onChange={(e) => setSlideMode(e.target.value as SlideMode)}
                className="mt-1 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-xs font-semibold text-[#181614]"
              >
                <option value="none">Keep existing slides ($0)</option>
                <option value="side">Side-Mount Ball-Bearing Soft-Close (Accuride/KV)</option>
                <option value="under">Concealed Undermount Soft-Close (Blum TANDEM)</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#57534e]">
                Include Hardware Drilling Jig?
              </span>
              <select
                value={jigMode}
                onChange={(e) => setJigMode(e.target.value as JigMode)}
                className="mt-1 w-full rounded-xl border border-[#d6cfc4] bg-[#faf8f5] px-3 py-2.5 text-xs font-semibold text-[#181614]"
              >
                <option value="none">No jig needed ($0)</option>
                <option value="king">King&amp;Charles Aluminum Jig (~$29)</option>
                <option value="kreg">Kreg KHI-PULL-PRO Jig (~$44)</option>
                <option value="tp1934">True Position Tools TP-1934 Pro (~$209)</option>
              </select>
            </label>
          </div>

          <label className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#e5e0d8] bg-[#faf8f5] px-4 py-3 text-xs font-semibold text-[#181614]">
            <input
              type="checkbox"
              checked={addSpare}
              onChange={(e) => setAddSpare(e.target.checked)}
              className="h-4 w-4 accent-[#9e7332]"
            />
            Add +10% same-dye-lot spare buffer (prevents shade mismatch if a piece chips later)
          </label>

          {/* 3-Tier Cards */}
          <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
            {calc.tiers.map((tier, idx) => (
              <div
                key={tier.id}
                className={`flex flex-col rounded-2xl border p-4 ${
                  idx === 1
                    ? "border-[#c89b54] bg-[#faf6ee] shadow-sm"
                    : "border-[#e5e0d8] bg-white"
                }`}
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9e7332]">
                  {tier.name.split("·")[0]}
                </div>
                <div className="mt-0.5 font-display text-sm font-bold text-[#181614]">
                  {tier.name.split("·")[1]}
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-[#181614]">
                  ${tier.total.toLocaleString()}
                </div>
                <div className="mt-1 font-mono text-[10px] font-semibold text-[#57534e]">
                  {tier.brands}
                </div>
                <p className="mt-2 flex-1 text-[11px] leading-snug text-[#57534e]">{tier.note}</p>
                <div className="mt-3">
                  <AmazonButton
                    target={{ queryUS: tier.queryUS, queryES: tier.queryES }}
                    label="Shop Tier on Amazon"
                    className="btn btn-amazon w-full px-3 py-2 text-[11px]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chef-Stack Serrated Shopping Receipt */}
        <div className="receipt-card mx-auto w-full max-w-md p-6 sm:p-7">
          <div className="border-b border-dashed border-[#181614]/35 pb-3 text-center">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#57534e]">
              CABINETPULLMATCH.COM
            </div>
            <h3 className="mt-1 font-display text-xl font-extrabold text-[#181614]">
              KITCHEN HARDWARE RECEIPT
            </h3>
            <div className="mt-0.5 font-mono text-[10px] text-[#57534e]">
              ESTIMATED PIECE COUNT · {addSpare ? "INCL. +10% LOT BUFFER" : "EXACT COUNT"}
            </div>
          </div>

          <dl className="mt-4 space-y-2.5 font-mono text-xs text-[#181614]">
            <div className="flex items-baseline">
              <dt>DOOR KNOBS / PULLS</dt>
              <span className="receipt-leader" />
              <dd className="font-bold">{calc.doorPieces} pcs</dd>
            </div>
            <div className="flex items-baseline">
              <dt>STD DRAWER PULLS</dt>
              <span className="receipt-leader" />
              <dd className="font-bold">{calc.stdPullPieces} pcs</dd>
            </div>
            {calc.widePullPieces > 0 && (
              <div className="flex items-baseline">
                <dt>WIDE PULLS (8&Prime;–10&Prime;)</dt>
                <span className="receipt-leader" />
                <dd className="font-bold">{calc.widePullPieces} pcs</dd>
              </div>
            )}
            {appliancePanels > 0 && (
              <div className="flex items-baseline">
                <dt>APPLIANCE PULLS</dt>
                <span className="receipt-leader" />
                <dd className="font-bold">{appliancePanels} pcs</dd>
              </div>
            )}
            <div className="flex items-baseline border-t border-dashed border-[#181614]/25 pt-2">
              <dt className="font-bold">TOTAL DECORATIVE</dt>
              <span className="receipt-leader" />
              <dd className="font-extrabold">{calc.totalDecorative + appliancePanels} pcs</dd>
            </div>
            {calc.totalHinges > 0 && (
              <div className="flex items-baseline">
                <dt>SOFT-CLOSE HINGES</dt>
                <span className="receipt-leader" />
                <dd className="font-bold">{calc.totalHinges} pcs</dd>
              </div>
            )}
            {calc.totalSlidePairs > 0 && (
              <div className="flex items-baseline">
                <dt>DRAWER SLIDE PAIRS</dt>
                <span className="receipt-leader" />
                <dd className="font-bold">{calc.totalSlidePairs} pairs</dd>
              </div>
            )}
            {calc.jig.cost > 0 && (
              <div className="flex items-baseline">
                <dt>DRILLING JIG</dt>
                <span className="receipt-leader" />
                <dd className="font-bold">~${calc.jig.cost}</dd>
              </div>
            )}
          </dl>

          <div className="mt-4 space-y-1.5 border-y border-dashed border-[#181614]/35 py-3 font-mono text-xs">
            <div className="flex justify-between">
              <span>VALUE TIER (RAVINTE)</span>
              <span className="font-bold">${calc.tiers[0].total}</span>
            </div>
            <div className="flex justify-between text-[#9e7332]">
              <span className="font-bold">DESIGNER (AMEROCK)</span>
              <span className="font-extrabold">${calc.tiers[1].total}</span>
            </div>
            <div className="flex justify-between">
              <span>PRO (HICKORY / BLUM)</span>
              <span className="font-bold">${calc.tiers[2].total}</span>
            </div>
          </div>

          <p className="mt-3 font-serif text-base italic text-[#292524]">
            &ldquo;Order {calc.doorPieces} × 1&Prime; screws for doors and{" "}
            {Math.max(1, (calc.stdPullPieces + calc.widePullPieces) * 2)} × 1-3/4&Prime; breakaway
            #8-32 screws for double-front drawers.&rdquo;
          </p>

          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={copyReceipt}
              className="btn btn-dark w-full py-2.5 text-xs"
            >
              {copied ? "✓ Shopping List Copied!" : "Copy Shopping Receipt"}
            </button>
            {calc.jig.cost > 0 && (
              <AmazonButton
                target={{ queryUS: calc.jig.queryUS, queryES: calc.jig.queryES }}
                label={`Add ${calc.jig.label} on Amazon`}
                className="btn btn-ghost w-full py-2 text-[11px]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
