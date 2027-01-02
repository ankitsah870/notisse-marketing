import { siteUrl } from "@/lib/site";

export function GET() {
  return Response.redirect(new URL("/notisse-social-preview.png", siteUrl), 307);
}
