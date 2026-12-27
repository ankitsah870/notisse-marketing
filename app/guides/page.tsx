import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Band, Label } from "@/components/v2/kit";
import { isFinished, visibleGuides } from "@/content/guides";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/guides",
  "Guides for getting clear client feedback",
  "Plain guides for freelance designers and small studios: collect feedback in one place, decode vague comments and end revision rounds.",
);

export default function GuidesPage() {
  const list = visibleGuides();
  if (list.length === 0) notFound();

  return (
    <Band labelledBy="guides-title" className="!pt-12 !pb-20 sm:!pt-16 sm:!pb-28 lg:!pt-20 lg:!pb-32">
      <Label>Guides</Label>
      <h1
        id="guides-title"
        className="hero-rise mt-6 max-w-[18ch] font-display text-[clamp(2.75rem,1.6rem+4vw,5rem)] leading-[1] tracking-[-0.025em] text-ink"
      >
        Clearer feedback, fewer rounds.
      </h1>
      <ul className="mt-12 max-w-[46rem] border-t border-rule">
        {list.map((g) => (
          <li key={g.slug} className="border-b border-rule">
            <Link href={`/guides/${g.slug}`} className="group block py-8">
              <h2 className="text-[1.375rem] font-medium leading-snug tracking-[-0.02em] text-ink group-hover:underline group-hover:decoration-ink/30 group-hover:underline-offset-4">
                {g.title}
              </h2>
              <p className="mt-3 text-[1.0625rem] text-ink-soft">{g.summary}</p>
              {!isFinished(g) && <p className="mt-3 text-sm font-medium text-electric">Draft: not public yet</p>}
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}
