"use client";

import { ActionLink } from "@/components/ui";

/** Shown instead of a blank page when something on a page throws while it renders. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-[40rem] px-5 py-32 text-center">
      <h1 className="text-[2.5rem] leading-tight">Something went wrong.</h1>
      <p className="mx-auto mt-5 max-w-[28rem] text-[1.0625rem] text-[#555555]">
        This page didn’t load. Try again, or start from the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-ink px-6 py-3 text-[0.9375rem] font-medium text-white transition-colors hover:bg-black active:scale-[0.97]"
        >
          Try again
        </button>
        <ActionLink href="/">Go to the homepage</ActionLink>
      </div>
    </div>
  );
}
