import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative">
      <div className="absolute inset-0 cad-grid pointer-events-none" />
      <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 py-24 lg:py-40 min-h-[70vh] flex flex-col justify-center">
        <div className="flex items-center gap-3 mono text-[10px] tracking-[0.3em] uppercase text-fg-dim mb-10">
          <span className="text-signal">ERR · 404</span>
          <span className="w-8 h-px bg-[var(--line-strong)]" />
          <span>SPEC NOT FOUND</span>
        </div>
        <h1 className="display-tight text-6xl md:text-8xl lg:text-[140px] leading-[0.9]">
          Page not <span className="text-accent">forged</span>.
        </h1>
        <p className="mt-8 text-lg text-fg-soft max-w-xl">
          The page you were looking for isn&apos;t in this catalog. Try the
          product index or head back to the home spec sheet.
        </p>
        <div className="mt-10 flex gap-3 flex-wrap">
          <Link href="/" className="btn-primary">
            Home
            <ArrowUpRight size={14} />
          </Link>
          <Link href="/products" className="btn-ghost">
            Browse Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}
