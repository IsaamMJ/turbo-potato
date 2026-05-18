import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsBrowser } from "./browser";

export const metadata: Metadata = {
  title: "Catalog — Flanges, Fittings & Pipe",
  description:
    "Browse OSTAR Group's full product catalog — forged flanges to ANSI, ASME, DIN, BS and JIS, butt-weld fittings, and seamless/welded line pipe.",
};

export default function ProductsPage() {
  return (
    <>
      <header className="relative border-b border-[var(--line)] overflow-hidden">
        <div className="absolute inset-0 cad-grid pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 30% 0%, rgba(122,224,195,0.08), transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 pt-14 lg:pt-20 pb-14 lg:pb-20">
          <div className="flex items-center gap-3 mono text-[10px] tracking-[0.3em] uppercase text-fg-dim mb-10">
            <span className="text-accent">/CATALOG</span>
            <span className="w-8 h-px bg-[var(--line-strong)]" />
            <span>SPEC SHEETS · 2026.01</span>
          </div>

          <h1 className="display-tight text-5xl md:text-7xl lg:text-[120px] leading-[0.9]">
            Catalog<span className="text-accent">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-fg-soft leading-relaxed">
            Every flange family, every fitting class, every line-pipe schedule.
            Filter by family or standard, then dispatch a quote via WhatsApp or
            our enquiry form.
          </p>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-24 text-fg-mute mono text-xs tracking-[0.2em] uppercase">
            Loading catalog…
          </div>
        }
      >
        <ProductsBrowser />
      </Suspense>
    </>
  );
}
