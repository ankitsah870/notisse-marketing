import type { Metadata } from "next";

/** The public address of the site: set NEXT_PUBLIC_SITE_URL to switch domains. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://notisse.in";

/** One page's title, description, canonical and share cards. `title` gets " | Notisse" added unless `absolute`. */
export function pageMeta(path: string, title: string, description: string, absolute = false): Metadata {
  const full = absolute ? title : `${title} | Notisse`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Notisse", title: full, description, url: path, images: ["/notisse-social-preview.png"] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/notisse-social-preview.png"] },
  };
}
