import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaPair } from "@/components/CtaPair";
import { Band, Label } from "@/components/v2/kit";
import { extensionStoreUrl } from "@/content/brand";
import { type Block, isFinished, visibleGuides } from "@/content/guides";
import { pageMeta, siteUrl } from "@/lib/site";

export const dynamicParams = true;

export function generateStaticParams() {
  return visibleGuides().map((g) => ({ slug: g.slug }));
}

const find = (slug: string) => visibleGuides().find((g) => g.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = find((await params).slug);
  if (!g) return {};
  const seoTitles: Record<string, string> = {
    "collect-website-feedback-from-clients": "How to collect website feedback from clients",
    "vague-client-feedback": "How to handle vague client feedback",
  };
  const meta = pageMeta(`/guides/${g.slug}`, seoTitles[g.slug] ?? g.title, g.summary);
  // A draft must never be indexed, even if a preview build shows it.
  return isFinished(g) ? meta : { ...meta, robots: { index: false, follow: false } };
}

function render(b: Block, i: number) {
  switch (b.t) {
    case "h2":
      return (
        <h2 key={i} className="!mt-12 text-[1.5rem] font-medium leading-snug tracking-[-0.02em] text-ink">
          {b.text}
        </h2>
      );
    case "p":
      return <p key={i}>{b.text}</p>;
    case "ul":
      return (
        <ul key={i} className="list-disc space-y-2 pl-6 marker:text-ink-faint">
          {b.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "qa":
      return (
        <div key={i} className="!mt-8">
          <h3 className="text-[1.1875rem] font-medium leading-snug tracking-[-0.01em] text-ink">{b.q}</h3>
          <p className="mt-2">{b.a}</p>
          {b.storeLink && (
            <p className="mt-2 text-sm">
              <a
                href={extensionStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink/30 underline-offset-2 hover:text-ink"
              >
                Get the Notisse extension on the Chrome Web Store
              </a>
            </p>
          )}
          {b.source && (
            <p className="mt-2 text-sm text-ink-faint">
              Source:{" "}
              <Link href={b.source.href} className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
                {b.source.label}
              </Link>
            </p>
          )}
        </div>
      );
    case "needs":
      return (
        <aside key={i} className="rounded-2xl border border-dashed border-electric/50 bg-electric/5 p-5 text-[0.9375rem] text-ink">
          <strong className="font-medium text-electric">Needs your own words</strong>
          <p className="mt-2">{b.text}</p>
        </aside>
      );
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = find((await params).slug);
  if (!g) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.summary,
    datePublished: g.published,
    dateModified: g.published,
    mainEntityOfPage: `${siteUrl}/guides/${g.slug}`,
    author: { "@type": "Person", name: "Ankit Sah" },
    publisher: { "@id": `${siteUrl}/#org` },
  };

  return (
    <Band labelledBy="guide-title" plain className="!pt-12 !pb-20 sm:!pt-16 sm:!pb-28 lg:!pt-20 lg:!pb-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <Label>
        <Link href="/guides" className="hover:text-ink">
          Guides
        </Link>
      </Label>
      <h1
        id="guide-title"
        className="hero-rise mt-6 max-w-[24ch] font-display text-[clamp(2.25rem,1.4rem+3.5vw,4rem)] leading-[1.02] tracking-[-0.025em] text-ink"
      >
        {g.title}
      </h1>
      {!isFinished(g) && (
        <p className="mt-6 max-w-[42rem] rounded-xl bg-electric/5 px-4 py-3 text-sm text-ink">
          Draft: this guide is not public. Blue boxes mark where your own experience is needed.
        </p>
      )}
      <article className="mt-10 max-w-[42rem] space-y-5 text-[1.0625rem] leading-[1.7] text-ink-soft">{g.blocks.map(render)}</article>
      <div className="mt-14 max-w-[42rem] border-t border-rule pt-10">
        <p className="mb-6 text-[1.0625rem] text-ink-soft">Want comments pinned to the exact spot, with no account for your client?</p>
        <CtaPair />
      </div>
    </Band>
  );
}
