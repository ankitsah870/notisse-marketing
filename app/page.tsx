import type { Metadata } from "next";
import { Closing } from "@/components/v2/Closing";
import { Faq, GetStarted, Trust, WhoItsFor } from "@/components/v2/sections/Closing";
import { DemoVideo } from "@/components/v2/sections/DemoVideo";
import { Collaboration, HowItWorks, ReviewBoardDemo } from "@/components/v2/sections/Middle";
import { Features, Hero, ReviewTypes, WhyMargin } from "@/components/v2/sections/Opening";
import { jsonLd } from "@/lib/jsonLd";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/",
  "Notisse: website feedback tool for client reviews",
  "Collect clear client feedback on websites, Android apps, images and PDFs in one place. Clients need no account. Free to start.",
  true,
);

/*
 * No FAQPage schema: Google now shows FAQ rich results only for authoritative government and health sites,
 * so it would add markup without benefit. The FAQ answers are still in the server-rendered HTML.
 */
export default function V2Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <WhyMargin />
      <ReviewTypes />
      <Features />
      <HowItWorks />
      <DemoVideo />
      <Collaboration />
      <ReviewBoardDemo />
      <WhoItsFor />
      <Trust />
      <GetStarted />
      <Faq />
      <Closing />
    </>
  );
}
