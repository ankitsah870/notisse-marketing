import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaPair } from "@/components/CtaPair";
import { Band, Label } from "@/components/v2/kit";
import { CHECKED, comparisons, findComparison } from "@/content/compare";
import { bookingEmail } from "@/content/payment";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;

export const generateStaticParams = () => comparisons.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = findComparison((await params).slug);
  if (!c) return {};
  return pageMeta(
    `/compare/${c.slug}`,
    `Notisse and ${c.name}: what each says on its own pages`,
    `A side-by-side of Notisse and ${c.name}: what can be reviewed, client accounts, free options and prices, from each product’s own public pages. Checked ${CHECKED}.`,
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-4 list-disc space-y-3 pl-6 text-[1.0625rem] leading-[1.6] text-ink-soft marker:text-ink-faint">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = findComparison((await params).slug);
  if (!c) notFound();

  return (
    <Band labelledBy="compare-title" plain className="!pt-12 !pb-20 sm:!pt-16 sm:!pb-28 lg:!pt-20 lg:!pb-32">
      <Label>
        <Link href="/compare" className="hover:text-ink">
          Compare
        </Link>
      </Label>
      <h1 id="compare-title" className="hero-rise mt-6 max-w-[20ch] font-display text-[clamp(2.5rem,1.4rem+4vw,4.75rem)] leading-[1] tracking-[-0.025em] text-ink">
        Notisse and {c.name}
      </h1>
      <p className="mt-6 max-w-[42rem] text-[1.0625rem] text-ink-soft">
        {c.summary} We checked {c.name}’s public pages on {CHECKED}. Prices and features change, so check their pages before you decide.
      </p>

      <div className="mt-12 max-w-[64rem] border-t border-rule">
        <div className="hidden grid-cols-[12rem_1fr_1fr] gap-8 border-b border-rule py-4 text-sm font-medium text-ink md:grid">
          <span className="sr-only">Topic</span>
          <span className="col-start-2">{c.name}</span>
          <span>Notisse</span>
        </div>
        {c.rows.map((r) => (
          <div key={r.label} className="grid gap-3 border-b border-rule py-7 md:grid-cols-[12rem_1fr_1fr] md:gap-8">
            <h2 className="text-[1.0625rem] font-medium text-ink">{r.label}</h2>
            <p className="text-[1rem] leading-[1.6] text-ink-soft">
              <span className="mb-1 block text-sm font-medium text-ink md:hidden">{c.name}</span>
              {r.them}
            </p>
            <p className="text-[1rem] leading-[1.6] text-ink-soft">
              <span className="mb-1 block text-sm font-medium text-ink md:hidden">Notisse</span>
              {r.us}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid max-w-[64rem] gap-12 md:grid-cols-2">
        <section aria-labelledby="stronger-title">
          <h2 id="stronger-title" className="text-[1.5rem] font-medium leading-snug tracking-[-0.02em] text-ink">
            Where {c.name} is stronger
          </h2>
          <List items={c.theyAreStronger} />
        </section>
        <section aria-labelledby="fit-title">
          <h2 id="fit-title" className="text-[1.5rem] font-medium leading-snug tracking-[-0.02em] text-ink">
            Where Notisse may fit better
          </h2>
          <List items={c.whereWeFit} />
        </section>
      </div>

      <section aria-labelledby="sources-title" className="mt-14 max-w-[42rem] border-t border-rule pt-8">
        <h2 id="sources-title" className="text-[1.0625rem] font-medium text-ink">
          Sources, checked {CHECKED}
        </h2>
        <ul className="mt-3 space-y-2 text-[0.9375rem] text-ink-soft">
          {c.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-ink-faint">
          {c.name} is a trademark of its owner. Notisse is not affiliated with or endorsed by {c.name}. We describe {c.name}’s product only from its public pages, in our own words.
          Spot a mistake?{" "}
          <a href={`mailto:${bookingEmail}?subject=${encodeURIComponent(`Correction: ${c.name} comparison`)}`} className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
            Email us
          </a>{" "}
          and we will fix it.
        </p>
      </section>

      <div className="mt-12 max-w-[42rem]">
        <CtaPair />
      </div>
    </Band>
  );
}
