"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto max-w-[1280px] px-6 lg:px-10 py-32 min-h-[60vh] flex flex-col justify-center">
      <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-fg-mute mb-8">
        ERR · UNCAUGHT
      </p>
      <h1 className="text-6xl md:text-8xl font-medium tracking-tight leading-[0.95]">
        Something <span className="text-accent">went wrong</span>.
      </h1>
      <p className="mt-8 text-lg text-fg-soft max-w-xl">
        An unexpected exception was thrown while rendering this page. Try the
        action again or return home.
      </p>
      <div className="mt-10 flex gap-3 flex-wrap">
        <button
          onClick={reset}
          className="inline-flex items-center gap-3 bg-accent text-bg px-7 py-4 text-[12px] tracking-[0.18em] uppercase font-medium hover:bg-accent-deep transition-colors"
        >
          Retry
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-3 border border-line-strong hover:border-accent text-fg px-7 py-4 text-[12px] tracking-[0.18em] uppercase transition-colors"
        >
          Home
        </Link>
      </div>
    </section>
  );
}
