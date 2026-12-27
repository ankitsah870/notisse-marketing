import { offer } from "./offer";

/**
 * Facts for the comparison pages. Rules (agreed with Ankit, 2026-12-27):
 * - Competitor names are plain text only. No logos, screenshots, copied wording or design.
 * - Only facts from the competitor's own public pages, each with a source link and the date we checked.
 * - No "better", "best" or "cheaper", no insults, nothing unverified. Say where they are stronger.
 * - Recheck every 90 days (CHECKED below). If a fact changed, fix it or take the page down.
 * Our own side only states what the site and the app already say. Verified in the app code on 2026-12-27:
 * free plan = one active project; a guest link for a website or web app needs the Chrome extension;
 * an image or PDF guest link needs only a name.
 */
export const CHECKED = "27 December 2026";

export type Source = { label: string; url: string };
export type Row = { label: string; them: string; us: string };
export type Compare = {
  slug: string;
  name: string;
  summary: string;
  sources: Source[];
  rows: Row[];
  theyAreStronger: string[];
  whereWeFit: string[];
};

const us = {
  reviewed: "Websites, web apps, Android apps, images and PDFs.",
  account:
    "Images and PDFs: your client opens a link, types a name and starts. Nothing to install. Websites and web apps: your client installs our browser extension for Chrome once.",
  free: "A free plan with one active project and no card. Archived projects do not count.",
  paid: `Founding lifetime seats, paid once: ₹${offer.inr.toLocaleString("en-IN")} / $${offer.price} for Solo, ₹${offer.studioInr.toLocaleString("en-IN")} / $${offer.studioPrice} for Studio (up to ${offer.studio.members} members). Seats are limited. Monthly plans are not open yet.`,
  board: "A Review Board with four statuses: To do, In progress, In review, Done.",
};

export const comparisons: Compare[] = [
  {
    slug: "pastel",
    name: "Pastel",
    summary: "Both tools let a client leave comments on a website. Here is what each one says on its own pages.",
    sources: [
      { label: "Pastel pricing (usepastel.com/plans)", url: "https://usepastel.com/plans" },
      { label: "Pastel homepage (usepastel.com)", url: "https://usepastel.com/" },
    ],
    rows: [
      {
        label: "What can be reviewed",
        them: "Live websites, images and PDFs. The homepage also lists videos, ads, social posts, wireframes and design work.",
        us: us.reviewed,
      },
      {
        label: "Does the client need an account?",
        them: "The pages say anyone can comment or view without an account.",
        us: us.account,
      },
      {
        label: "Free option",
        them: "A free plan for 1 user and 1 canvas (one active canvas at a time). The FAQ also lists a 14-day free trial of paid plans, no card.",
        us: us.free,
      },
      {
        label: "Paid plans",
        them: "Pro $35 a month ($29 a month billed yearly): 2 users, 3 canvases. Team $119 a month ($99 billed yearly): from 5 users, unlimited canvases. Enterprise $450 a month, billed yearly. The page shows a $ sign and does not name the currency.",
        us: us.paid,
      },
      {
        label: "Tracking changes",
        them: "Lists comment labels, assigning comments, deadlines and resolving comments. Team adds project-tool integrations and webhook export.",
        us: us.board,
      },
    ],
    theyAreStronger: [
      "More kinds of work: Pastel lists videos, ads, social posts and wireframes as well as websites, images and PDFs.",
      "A tool to test a page at different screen sizes, which Pastel lists on its pricing page.",
      "Deadlines for feedback.",
      "Integrations with project tools such as Trello, Asana, Jira, ClickUp and Monday, plus webhook export, on its Team plan.",
      "A SOC 2 report on its Enterprise plan, and a free trial of its paid plans.",
      "For a live website, its pages describe commenting by link with no account. Notisse asks the client to install a browser extension once.",
    ],
    whereWeFit: [
      "You want to pay once instead of every month, in rupees or in dollars.",
      "You also review Android apps. Android app review is not listed on the Pastel pages we read.",
      "You want a free plan to start with: one active project, no card.",
      "You want every comment to move through four clear statuses on a Review Board.",
    ],
  },
  {
    slug: "bugherd",
    name: "BugHerd",
    summary: "Both tools let a client point at a spot and comment. Here is what each one says on its own pages.",
    sources: [
      { label: "BugHerd pricing (bugherd.com/pricing)", url: "https://bugherd.com/pricing" },
      { label: "BugHerd homepage (bugherd.com)", url: "https://bugherd.com/" },
    ],
    rows: [
      {
        label: "What can be reviewed",
        them: "Live websites, plus feedback on Figma designs, PDFs and images.",
        us: us.reviewed,
      },
      {
        label: "Does the client need an account?",
        them: "The pages say clients do not need accounts or log-ins. The site owner adds BugHerd with a browser extension or a one-line code snippet.",
        us: us.account,
      },
      {
        label: "Free option",
        them: "No free plan is listed. The homepage lists a 7-day free trial with no card, and a 60-day money-back guarantee.",
        us: us.free,
      },
      {
        label: "Paid plans",
        them: "Standard $50 a month ($42 a month billed yearly): 5 members. Studio $80 ($67 billed yearly): 10 members. Premium $150 ($125 billed yearly): 25 members. Prices are in US dollars, before tax. Unlimited projects and clients on all plans.",
        us: us.paid,
      },
      {
        label: "Tracking changes",
        them: "Every comment becomes a task on a Kanban board, with a screenshot and details such as browser, system and screen size. Also lists video feedback, text edit suggestions and about 21 integrations.",
        us: us.board,
      },
    ],
    theyAreStronger: [
      "Automatic screenshots and technical details with each comment, which BugHerd lists on its pages.",
      "Video feedback, text edit suggestions and session replay (Premium plan only).",
      "A Kanban task board and around 21 integrations, with export to CSV, XML and JSON.",
      "A 60-day money-back guarantee, against our 7-day full refund.",
      "Its pages say clients need no account or log-in, including for live websites.",
    ],
    whereWeFit: [
      "You want to pay once instead of every month, in rupees or in dollars.",
      "You also review Android apps. Android app review is not listed on the BugHerd pages we read.",
      "You want a free plan to start with: one active project, no card.",
      "Your client mostly sends images or PDFs: they open a link, type a name and start, with nothing to install.",
    ],
  },
];

export const findComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
