import type { Metadata } from "next";
import KitchenBudgetCalculator from "@/components/KitchenBudgetCalculator";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Whole-Kitchen Cabinet Hardware Budget Calculator",
  description:
    "Calculate how many cabinet pulls, knobs, soft-close hinges, drawer slides, and spare screws your kitchen needs—comparing 3 real Amazon price tiers.",
  alternates: { canonical: `${SITE_URL}/budget-calculator/` },
  robots: { index: true, follow: true },
};

export default function BudgetCalculatorPage() {
  return (
    <div className="pt-4">
      <div className="wrap pt-6">
        <h1 className="font-display text-3xl font-extrabold text-[#181614] sm:text-4xl">
          Whole-Kitchen Hardware Renovation Budget Calculator
        </h1>
      </div>
      <KitchenBudgetCalculator />
    </div>
  );
}
