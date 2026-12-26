/**
 * The sales/contact email stays server/fallback-only while buttons navigate cleanly inside the site to /contact.
 * UPI details are only ever sent privately by reply (never placed on the website).
 */
export const bookingEmail: string = "hello@notisse.in";

export function bookingUrl(subject: string, lines: string[]) {
  if (!bookingEmail) return null;
  const body = lines.join("\n");
  return `mailto:${bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** The Notisse app. Free accounts are created there; paid seats still go through /contact. */
export const appUrl = "https://app.notisse.in";
export const signupUrl = `${appUrl}/login?mode=signup`;
export const loginUrl = `${appUrl}/login`;
export const claimLifetimePath = "/contact?topic=lifetime";
export const claimStudioPath = "/contact?topic=studio";
export const contactPath = "/contact";
