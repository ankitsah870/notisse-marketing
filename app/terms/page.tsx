import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = pageMeta(
  "/terms",
  "Terms",
  "Simple terms for using Notisse, founding lifetime seats, and refunds.",
);

export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>Last updated: 19 December 2026.</p>
      <p>By using Notisse, you agree to these plain terms.</p>
      <h2>Who can use Notisse</h2>
      <p>
        Notisse is a business tool intended for individuals and teams aged 18 and older. By creating a workspace or
        joining a review, you confirm that you are at least 18 years old.
      </p>
      <h2>Plans and lifetime seats</h2>
      <p>
        The Free plan includes 1 active project and unlimited client guests. Founding lifetime (₹3,999 / $49 once, 1 person, 50 seats)
        and Studio forever (₹11,999 / $149 once, up to 5 people, 20 seats) are one-time payments for as long as Notisse runs.
        Founding lifetime includes a 20-minute setup call and Studio forever a 30-minute team call.
      </p>
      <h2>Payment</h2>
      <p>
        Request a seat through the contact form or by email to hello@notisse.in. Payment is by UPI or bank
        transfer after we confirm by email. Nothing is charged on this site.
      </p>
      <h2>Refunds</h2>
      <p>
        Founding lifetime and Studio forever seats come with a 7-day full refund—email hello@notisse.in
        within 7 days of payment for a full refund.
      </p>
      <h2>Acceptable use &amp; takedowns</h2>
      <p>
        Use Notisse only on websites, apps, images and PDFs you own or have permission to review. Do not abuse guest
        links or upload unlawful content. To report infringing or unlawful content, email hello@notisse.in—valid
        requests are acknowledged within 24 hours and resolved within 15 days.
      </p>
      <h2>Business details &amp; governing law</h2>
      <p>
        Notisse is operated by Ankit Sah (India). Questions about these terms or your account can be sent to
        hello@notisse.in. These terms are governed by the laws of India.
      </p>
    </LegalPage>
  );
}
