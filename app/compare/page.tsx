import type { Metadata } from "next";
import Link from "next/link";
import { Band, Label } from "@/components/v2/kit";
import { CHECKED, comparisons } from "@/content/compare";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/compare",
  "Notisse compared with other feedback tools",
  "Plain side-by-side facts for Notisse and other client feedback tools, taken from each product’s own public pages, with sources and the date we checked.",
);

export default function ComparePage() {
  return (
    <Band labelledBy="compare-title" className="!pt-12 !pb-20 sm:!pt-16 sm:!pb-28 lg:!pt-20 lg:!pb-32">
      <Label>Compare</Label>
      <h1 id="compare-title" className="hero-rise mt-6 max-w-[18ch] font-display text-[clamp(2.75rem,1.6rem+4vw,5rem)] leading-[1] tracking-[-0.025em] text-ink">
        Side by side, in plain facts.
      </h1>
      <p className="mt-6 max-w-[42rem] text-[1.0625rem] text-ink-soft">
        Each page lists what the other tool says on its own public pages, and what Notisse says on ours. We link every source and show the date we checked. We also say where the other tool is stronger.
        Last checked {CHECKED}.
      </p>
      <ul className="mt-12 max-w-[46rem] border-t border-rule">
        {comparisons.map((c) => (
          <li key={c.slug} className="border-b border-rule">
            <Link href={`/compare/${c.slug}`} className="group block py-8">
              <h2 className="text-[1.375rem] font-medium leading-snug tracking-[-0.02em] text-ink group-hover:underline group-hover:decoration-ink/30 group-hover:underline-offset-4">
                Notisse and {c.name}
              </h2>
              <p className="mt-3 text-[1.0625rem] text-ink-soft">{c.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}
