"use client";

import Script from "next/script";

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}

const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

/** Which button was clicked, judged by where its link goes. Only these few clicks are counted. */
function eventFor(link: HTMLAnchorElement): string | null {
  const url = new URL(link.href, location.href);
  if (url.host === "app.notisse.in") return url.searchParams.get("mode") === "signup" ? "start-free" : "sign-in";
  if (url.origin === location.origin && url.pathname === "/contact") {
    const topic = url.searchParams.get("topic");
    return topic ? `claim-${topic}` : null;
  }
  return null;
}

/**
 * Privacy-friendly page views and button counts (Umami: no cookies, no personal data).
 * Renders nothing until NEXT_PUBLIC_UMAMI_WEBSITE_ID is set, and only counts visits to notisse.in.
 */
export function Analytics() {
  if (!websiteId) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      data-domains="notisse.in"
      data-do-not-track="true"
      strategy="afterInteractive"
      onLoad={() => {
        document.addEventListener("click", (e) => {
          const link = (e.target as Element).closest?.("a");
          const event = link && eventFor(link);
          if (event) window.umami?.track(event);
        });
      }}
    />
  );
}
