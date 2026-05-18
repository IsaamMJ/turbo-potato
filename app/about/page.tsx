import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { company } from "@/lib/products";

export const metadata: Metadata = {
  title: "Company — About OSTAR Group",
  description:
    "Founded 1998 in Mengcun, Hebei. Manufactured to ANSI, ASME, DIN, BS and JIS standards. ISO, TÜV and CE certified. Dubai sales hub since 2010.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative border-b border-[var(--line)] overflow-hidden">
        <div className="absolute inset-0 cad-grid pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 80% 10%, rgba(122,224,195,0.08), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 pt-14 lg:pt-20 pb-16 lg:pb-24">
          <div className="flex items-center gap-3 mono text-[10px] tracking-[0.3em] uppercase text-fg-dim mb-10">
            <span className="text-accent">/COMPANY</span>
            <span className="w-8 h-px bg-[var(--line-strong)]" />
            <span>OSTAR-GRP / 1998 → 2026</span>
          </div>
          <h1 className="display-tight text-5xl md:text-7xl lg:text-[120px] leading-[0.9]">
            About
            <br />
            <span className="text-accent">OSTAR Group.</span>
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <SectionLabel code="01" label="Introduction" />
          <div className="lg:col-span-9 max-w-3xl">
            <p className="display text-2xl lg:text-4xl leading-[1.18]">
              OSTAR Group is a professional manufacturer of high-pressure
              flanges and pipe fittings, founded 1998 in Mengcun County —
              the hometown of pipe fittings in <span className="text-accent">Hebei, China</span>.
            </p>
            <p className="mt-8 text-lg text-fg-soft leading-relaxed">
              Across an{" "}
              <span className="text-fg mono">880,000 m²</span> production
              complex, we forge{" "}
              <span className="text-fg mono">{company.capacityFlangesPerMonth}</span> of
              flanges and{" "}
              <span className="text-fg mono">{company.capacityFittingsPerMonth}</span> of
              fittings every month — supplied to Oil &amp; Gas, Petrochemical,
              Marine, Power and Construction projects across the GCC, Europe
              and beyond. Since 2010, OSTAR has operated a Dubai sales hub
              serving global industrial buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="history" className="relative border-b border-[var(--line)] bg-bg-2/40">
        <div className="absolute inset-0 cad-grid pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <SectionLabel code="02" label="History · Timeline" />
            <h2 className="lg:col-span-9 display-tight text-4xl lg:text-6xl">
              28 years of forging <span className="text-accent">standards</span>.
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-3" />
            <ol className="lg:col-span-9 relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--line-strong)]" />
              {company.history.map((h, i) => (
                <li
                  key={h.year}
                  className="relative pl-8 lg:pl-14 pb-10 last:pb-0 group"
                >
                  <div className="absolute left-[-4px] top-3 w-[9px] h-[9px] bg-accent rounded-full ring-4 ring-bg" />
                  <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8">
                    <span className="display-tight text-4xl lg:text-6xl text-fg/30 group-hover:text-accent transition-colors mono-feature shrink-0 w-32">
                      {h.year}
                    </span>
                    <div>
                      <span className="mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
                        EVT-{String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-2 text-lg lg:text-xl text-fg-soft max-w-2xl">
                        {h.event}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <SectionLabel code="03" label="Certifications" />
            <h2 className="lg:col-span-9 display-tight text-4xl lg:text-6xl">
              Audited and <span className="text-accent">documented</span>.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]">
            {company.certifications.map((c, i) => (
              <div
                key={i}
                className="bg-bg p-7 flex items-start gap-4 hover:bg-bg-2 transition-colors"
              >
                <span className="mono text-[10px] tracking-[0.2em] text-accent mt-1.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="display text-lg leading-tight text-fg">{c}</h3>
                  <p className="mt-3 mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
                    Third-party audited
                  </p>
                </div>
                <ShieldCheck size={16} className="text-accent/50" strokeWidth={1.5} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets / Industries */}
      <section className="relative border-b border-[var(--line)] bg-bg-2">
        <div className="absolute inset-0 cad-grid pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <SectionLabel code="04" label="Markets & Industries" />
            <h2 className="lg:col-span-9 display-tight text-4xl lg:text-6xl">
              Specified in{" "}
              <span className="text-accent">{company.markets.length}</span> markets.
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6">
              <h3 className="mono text-[10px] tracking-[0.25em] uppercase text-fg-dim mb-6">
                // industries
              </h3>
              <ul className="space-y-3 border-t border-[var(--line)]">
                {company.industries.map((i, idx) => (
                  <li
                    key={i}
                    className="flex items-baseline gap-4 border-b border-[var(--line)] py-3"
                  >
                    <span className="mono text-[10px] tracking-[0.18em] text-fg-dim w-6">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-2xl lg:text-3xl text-fg">{i}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <h3 className="mono text-[10px] tracking-[0.25em] uppercase text-fg-dim mb-6">
                // markets
              </h3>
              <div className="flex flex-wrap gap-2">
                {company.markets.map((m) => (
                  <span
                    key={m}
                    className="border border-[var(--line-strong)] hover:border-accent hover:text-accent transition-colors px-3 py-1.5 mono text-[11px] tracking-[0.18em] uppercase"
                  >
                    {m}
                  </span>
                ))}
              </div>

              <h3 className="mt-12 mono text-[10px] tracking-[0.25em] uppercase text-fg-dim mb-6">
                // awards
              </h3>
              <ul className="space-y-3 border-t border-[var(--line)]">
                {company.awards.map((a) => (
                  <li
                    key={a}
                    className="flex items-baseline gap-4 border-b border-[var(--line)] py-3 mono text-sm text-fg-soft"
                  >
                    <span className="text-accent">▸</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex items-baseline justify-between gap-6 flex-wrap">
            <h2 className="display-tight text-3xl lg:text-5xl max-w-2xl">
              Ready to <span className="text-accent">specify</span>?
            </h2>
            <Link href="/contact" className="btn-primary">
              Request Quote
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionLabel({ code, label }: { code: string; label: string }) {
  return (
    <div className="lg:col-span-3">
      <div className="flex items-center gap-3 mono text-[10px] tracking-[0.22em] uppercase">
        <span className="text-accent">{code}</span>
        <span className="w-6 h-px bg-[var(--line-strong)]" />
        <span className="text-fg-mute">{label}</span>
      </div>
    </div>
  );
}
