import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { art, shots } from "@/components/v2/kit";

const unsplashCredits = [...new Set([...Object.values(art), ...Object.values(shots)].map((a) => a.credit))].join(", ");

export const metadata: Metadata = pageMeta(
  "/privacy",
  "Privacy",
  "What Notisse collects on this website and in the app, and how to delete your data.",
);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>Notisse is built to collect only what is needed to run visual reviews for your projects and clients.</p>
      <h2>What we collect in the product and extension</h2>
      <p>
        Notisse saves your account name and email, the comments you write, images and PDFs you upload, and—only while
        you actively review a live website with the Chrome extension—a picture of the visible area when you pin a
        comment, the page address without query text, and the element you clicked. Typed form values, password fields
        and credit-card fields are masked automatically before leaving your browser or phone.
      </p>
      <p>
        The Chrome extension asks for permission to access all websites. This is so a review can run on whichever
        website you are reviewing, and so it can take the screenshot that goes with a comment. It adds nothing to a
        website until you start or resume a review on it.
      </p>
      <p>
        The Notisse extension&apos;s use of information complies with the Chrome Web Store User Data Policy, including
        the Limited Use requirements.
      </p>
      <h2>What we collect on this website</h2>
      <p>
        When you join our email list we store your email address and which page you signed up from. When you use the
        contact form we receive your name, email and message and forward them to our inbox through an email delivery
        service. Seat requests start in the contact form or by email to hello@notisse.in; payment is by UPI
        or bank transfer, never on this site.
      </p>
      <h2>Storage and data sharing</h2>
      <p>
        Workspace data is stored with Supabase and the web app runs on Vercel. Comments are visible only to the project
        owner, their team, and clients they invite. We never sell your data or use it for advertising.
      </p>
      <h2>Cookies &amp; local storage</h2>
      <p>
        The Notisse app uses strictly necessary session cookies from Supabase so signed-in owners stay logged in. This
        marketing website does not set advertising or tracking cookies, and uses no session-replay tools. We count page views and clicks on our main buttons with Umami, a privacy-friendly analytics service that sets no cookies and stores no personal data; it respects your browser’s Do Not Track setting. Your browser
        may remember non-personal display choices (such as your selected tab in interactive demos) while you browse.
      </p>
      <h2>Third-party services</h2>
      <p>
        Fonts are self-hosted on our own domain—no third-party font requests are sent to Google. We use Cloudflare Turnstile to block automated form spam when enabled, Umami Cloud for the visit counts above, and
        Unsplash for editorial photography and artwork shown on this site (by {unsplashCredits}).
      </p>
      <h2>Age requirement</h2>
      <p>
        Notisse is a business tool intended for people aged 18 and older. We do not knowingly collect personal
        information from anyone under 18.
      </p>
      <h2>Deleting your data</h2>
      <p>
        You can delete any project in Notisse, or email hello@notisse.in at any time to remove your email or
        workspace data. Every launch-update email includes an opt-out option.
      </p>
      <h2>Business contact, copyright takedowns &amp; grievances</h2>
      <p>
        Notisse is operated by Ankit Sah (India). Because Notisse hosts files and review captures uploaded by workspace
        owners and guests, anyone who believes content hosted on Notisse infringes copyright or is unlawful may email
        hello@notisse.in (Grievance Officer: Ankit Sah) with the project link and details. Valid requests are
        acknowledged within 24 hours and resolved within 15 days.
      </p>
    </LegalPage>
  );
}
