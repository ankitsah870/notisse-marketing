/**
 * Guides for freelance designers and small studios on getting clear client feedback.
 *
 * A "needs" block is a spot where Ankit adds one real experience of his own. Replace it with a
 * { t: "p" } block. A guide goes live only when it has no "needs" block left, so nothing half-written ships.
 * Rules: no invented numbers, quotes or client stories.
 */
export type Block =
  | { t: "h2"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "needs"; text: string };

export type Guide = {
  slug: string;
  title: string;
  /** Meta description and the line under the title in the list. */
  summary: string;
  /** ISO date. Change it to the day the guide goes live. */
  published: string;
  blocks: Block[];
};

export const guides: Guide[] = [
  {
    slug: "collect-website-feedback-from-clients",
    title: "How to collect client feedback on a website without screenshots and email threads",
    summary:
      "Feedback on a live website tends to arrive in five places at once. Here is a simple way to keep it in one, and to make each comment point at the exact spot.",
    published: "2026-12-27",
    blocks: [
      {
        t: "p",
        text: "You send your client the staging link on Monday. By Wednesday you have an email with six points, a chat message that says “the header feels off”, two screenshots with red circles, and a voice note from a call. Some of it contradicts the rest. None of it says which page, which device or which button.",
      },
      {
        t: "p",
        text: "This is the normal state of website feedback, and it is not your client’s fault. Clients are not trained to describe a page. You can fix most of the mess with a few habits you set before the link goes out.",
      },
      { t: "h2", text: "Pick one place for feedback and say so first" },
      {
        t: "p",
        text: "Feedback scatters because you never said where it should go. In the message that carries the link, write one sentence: “Please put all comments in this one place, not in email or chat.” Then hold to it. If a client emails a comment anyway, copy it into the one place yourself and reply with where it went. After two rounds, most clients follow the rule.",
      },
      { t: "h2", text: "Make every comment point at a place" },
      {
        t: "p",
        text: "“The button looks wrong” can mean five different buttons. A comment you can act on has three parts:",
      },
      {
        t: "ul",
        items: [
          "Where: the page and the exact element, not the section.",
          "What: what the client sees or wants changed, in their own words.",
          "On what: the device and browser, if it only breaks in one.",
        ],
      },
      {
        t: "p",
        text: "You cannot expect a client to type all three. So take the work off them. A screenshot with an arrow helps with “where”, but it travels without its page, its device and its history. A comment pinned to the element on the page itself carries all of that with it.",
      },
      { t: "h2", text: "Let the client comment without learning a tool" },
      {
        t: "p",
        text: "Every login you ask for is friction, and some clients will fall back to email instead. If you use a feedback tool, check what your client must do before the first comment. The best case is: open a link, click the thing, type. No account, no download, no video call to explain it.",
      },
      { t: "h2", text: "Give each comment a status" },
      {
        t: "p",
        text: "A list of comments is not a plan until each one has a state. Keep it small: to do, in progress, in review, done. This answers the question clients ask most (“did you fix that one?”) without an email, and it stops you from fixing the same point twice or missing one.",
      },
      { t: "h2", text: "Reply in the thread, not beside it" },
      {
        t: "p",
        text: "When you have a question about a comment, ask it under that comment. When you fix it, say so there. Six weeks later, when someone asks why the heading is blue, the answer is one click away instead of buried in a mailbox.",
      },
      {
        t: "needs",
        text: "ANKIT: add one real example here, in your own words. A time a client’s feedback got lost or misread on a website project: what it was, what it cost you (time, a redo, an awkward call). No names needed. Two or three sentences is enough. Do not invent one; if you have none, delete this block and tell me.",
      },
      { t: "h2", text: "A setup you can use today" },
      {
        t: "ul",
        items: [
          "Send the link with one rule: all comments in one place.",
          "Ask the client to name one person who collects feedback for their side.",
          "Fix in batches, and mark each comment done as you go.",
          "Send a short “what changed” note at the end of each round.",
        ],
      },
      {
        t: "p",
        text: "You can run this with a shared document and discipline. A tool such as Notisse does the same job with pins placed on the page itself, so each comment already knows where it belongs and clients need no account.",
      },
    ],
  },
  {
    slug: "vague-client-feedback",
    title: "Vague client feedback: how to turn “make it pop” into a change you can make",
    summary:
      "“Make it pop” is a feeling, not a request. Three questions and a habit of offering choices help you find the real change behind vague comments.",
    published: "2026-12-27",
    blocks: [
      {
        t: "p",
        text: "“Make it pop.” “It needs more energy.” “It does not feel premium.” Every designer who works with clients has a list of these. They are frustrating because there is nothing to act on. But they are not nonsense. They are a client’s honest reaction, said in the only words they have.",
      },
      {
        t: "p",
        text: "Your job is not to guess the change. It is to find it with the client in a few minutes, without making them feel they said something wrong.",
      },
      { t: "h2", text: "Treat it as a feeling first" },
      {
        t: "p",
        text: "A vague comment tells you the result does not match what the client pictured. It rarely tells you what to change. If you jump straight to a fix, you will often fix the wrong thing and lose a round. Slow down and find out what the picture was.",
      },
      { t: "h2", text: "Ask three questions" },
      {
        t: "ul",
        items: [
          "What did you expect to see here? (Their picture, in their words.)",
          "Where exactly does it bother you? (A spot on the page, not the whole page.)",
          "Is there something you have seen that feels right? (A reference, from any site or brand.)",
        ],
      },
      {
        t: "p",
        text: "The third one does most of the work. A single reference shows you whether “pop” means brighter colour, bigger type, more contrast or just more space around the thing that matters.",
      },
      { t: "h2", text: "Offer choices, not open questions" },
      {
        t: "p",
        text: "“What do you mean?” puts the work on the client, and many clients cannot answer it. Try “I can do this in two ways: stronger colour on the button, or a larger headline. Which is closer?” People are much better at picking than at describing.",
      },
      { t: "h2", text: "Likely meanings of common phrases" },
      {
        t: "p",
        text: "These are starting guesses, not answers. Always check them with the client before you change anything.",
      },
      {
        t: "ul",
        items: [
          "“Make it pop”: often contrast, a stronger accent colour, or a larger key element.",
          "“It feels busy”: usually too many things of equal weight; the fix is hierarchy and space, not removal.",
          "“Make the logo bigger”: sometimes about brand presence, sometimes about the page having no clear focus.",
          "“More modern”: commonly spacing, type choice or fewer borders and effects.",
          "“It does not feel like us”: the colour, tone of voice or imagery may be off. Ask for one thing that does feel like them.",
        ],
      },
      { t: "h2", text: "Say it back in one line" },
      {
        t: "p",
        text: "Before you change anything, write the request back in one sentence: “So I will increase the contrast on the call-to-action and make the headline one size larger. Right?” A yes costs the client five seconds. It saves you a round.",
      },
      {
        t: "needs",
        text: "ANKIT: add one real example. A vague comment you actually received, what you asked, and what it turned out to mean. Two or three sentences, no client name needed. Do not invent one; if you have none, delete this block and tell me.",
      },
      { t: "h2", text: "Keep the answer next to the comment" },
      {
        t: "p",
        text: "Once you know what the comment meant, record it where the comment lives. Next month, when the same client says “it feels flat” about another page, you and they can look back and see what “flat” meant last time. Over a few projects you learn each client’s vocabulary, and the vague comments get rarer.",
      },
    ],
  },
  {
    slug: "end-the-revision-round",
    title: "How to run a revision round that actually ends",
    summary:
      "Revision rounds drag on when nobody agrees what a round is or who says it is finished. Set the rules before round one and close each round on purpose.",
    published: "2026-12-27",
    blocks: [
      {
        t: "p",
        text: "A project is “almost done” for three weeks. Each round brings a few new points, and some of them undo the last round’s. Nobody is acting in bad faith. The project simply has no shape: nobody said what a round is, how many there are, or who has the last word.",
      },
      { t: "h2", text: "Say what a round is before it starts" },
      {
        t: "p",
        text: "Write it in your proposal or kickoff message in plain words. For example: “A round is one list of feedback from your side, sent once. I then make the changes and send the next version.” That one sentence already blocks the drip of single comments that arrive across a week.",
      },
      { t: "h2", text: "Agree how many rounds are included" },
      {
        t: "p",
        text: "Choose a number that fits the work and put it in writing, with what happens after: an extra round costs extra, or the extra rounds are billed by the hour. The exact rule is your business decision. What matters is that the client hears it at the start, not at the third round.",
      },
      { t: "h2", text: "Ask for one list from one person" },
      {
        t: "p",
        text: "Contradicting feedback often comes from several people on the client’s side who never compared notes. Ask the client to name one person who gathers everyone’s comments and sends one list. Contradictions then get resolved on their side, before they reach you.",
      },
      { t: "h2", text: "Sort every point into three piles" },
      {
        t: "ul",
        items: [
          "Fix: clear, in scope, and you know what to do.",
          "Question: you need an answer before you can act.",
          "New request: it was not in the agreed scope. Say so kindly and offer the price or the next round.",
        ],
      },
      {
        t: "p",
        text: "Send the sorted list back before you start. It shows the client you listened, and it turns scope questions into a calm conversation about the list rather than an argument about the work.",
      },
      { t: "h2", text: "Make “done” something the client says" },
      {
        t: "p",
        text: "A comment is done when the client agrees it is done, not when you finished typing. Mark each point as to do, in progress, in review, then done. The in-review step is where the client checks your change. When every point is done, ask for one clear sign-off message.",
      },
      {
        t: "needs",
        text: "ANKIT: add your own rule or one real situation. For example, how many rounds you include and how you handle a client who keeps adding points. Write it as you would tell a friend. Do not invent one; if you have no fixed rule, tell me and I will remove this block.",
      },
      { t: "h2", text: "Close the round on purpose" },
      {
        t: "p",
        text: "End each round with a short note: what changed, what is still open, and what you need from the client next. Projects fade when rounds end in silence. A closing note gives the next round a clear start and the project a clear end.",
      },
    ],
  },
];

/** Drafts show in dev, or in a build run with SHOW_GUIDE_DRAFTS=1. A real production build shows finished guides only. */
export const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_GUIDE_DRAFTS === "1";

export const isFinished = (g: Guide) => g.blocks.every((b) => b.t !== "needs");

export const visibleGuides = () => guides.filter((g) => showDrafts || isFinished(g));
