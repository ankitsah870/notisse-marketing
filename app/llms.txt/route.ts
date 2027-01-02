import { tagline } from "@/content/brand";
import { comparisons } from "@/content/compare";
import { guides, isFinished } from "@/content/guides";
import { offer } from "@/content/offer";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** A short plain-text product summary for AI search tools. */
export function GET() {
  return new Response(`# Notisse

${tagline} Notisse collects clear client feedback on websites, web apps, Android apps, images and PDFs in one place. Clients comment without an account. Internal notes stay private and every fix is tracked to done.

## Pricing
- Free: 1 active project, unlimited client guests, no card.
- ${offer.name}: ₹${offer.inr} / $${offer.price} once, ${offer.spots} seats, ${offer.refund}
- Studio forever: ₹${offer.studioInr} / $${offer.studioPrice} once, up to ${offer.studio.members} people, ${offer.studioSpots} seats.
- Monthly Solo (₹${offer.solo.inr} / $${offer.solo.usd}) and Studio (₹${offer.studio.inr} / $${offer.studio.usd}) open at launch.

## Getting started
- Create a free account at https://app.notisse.in/login?mode=signup (no card needed, 1 active project), or claim a lifetime seat on the contact page.

## Pages
- ${siteUrl}/product
- ${siteUrl}/use-cases
- ${siteUrl}/pricing

## Guides
${guides.filter(isFinished).map((g) => `- ${g.title}: ${siteUrl}/guides/${g.slug}`).join("\n")}

## Comparisons
${comparisons.map((c) => `- ${siteUrl}/compare/${c.slug}`).join("\n")}
`);
}
