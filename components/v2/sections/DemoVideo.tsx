import { Band, Label } from "../kit";

/** A silent walkthrough, drawn from our own design with sample data. Nothing loads until the visitor presses play. */
export function DemoVideo() {
  return (
    <Band labelledBy="demo-title" className="!pt-8 !pb-20 sm:!pb-28">
      <Label>See it in 40 seconds</Label>
      <h2 id="demo-title" className="mt-6 max-w-[22ch] text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink">
        From one link to Done.
      </h2>
      <video
        className="mt-10 aspect-video w-full max-w-[64rem] rounded-3xl border border-rule bg-[#fafafa]"
        controls
        playsInline
        preload="none"
        poster="/demo/notisse-demo-poster.webp"
        aria-describedby="demo-steps"
      >
        <source src="/demo/notisse-demo.mp4" type="video/mp4" />
      </video>
      <p id="demo-steps" className="mt-4 max-w-[42rem] text-sm text-ink-faint">
        An illustration with sample data, with no sound. You share a project by link, your client types a name and pins a comment on the work, and your team
        replies and moves it from To do to Done.
      </p>
    </Band>
  );
}
