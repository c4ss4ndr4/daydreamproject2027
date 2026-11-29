"use client";

import Link from "next/link";

/**
 * Shown only if a page has never been generated and the content source can’t be reached.
 * Pages that were generated before keep being served from cache while WordPress is down.
 */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="mx-auto max-w-content px-6 py-24 sm:px-10">
      <h1 className="text-h1">This page is taking a break.</h1>
      <p className="mt-4 max-w-measure">
        The content for this page couldn’t be loaded just now. Try again in a minute, or go back to{" "}
        <Link href="/">the home page</Link>.
      </p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">
        Try again
      </button>
    </main>
  );
}
