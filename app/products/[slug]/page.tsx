import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle, Mail, ChevronLeft, Download } from "lucide-react";
import { products, getProduct, whatsappEnquiryUrl, company } from "@/lib/products";

type Params = { slug: string };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Spec not found" };
  return {
    title: p.name,
    description: p.tagline,
  };
}

export default async function ProductDetail({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = products
    .filter((x) => x.slug !== p.slug && x.family === p.family)
    .slice(0, 3);

  const index = products.findIndex((x) => x.slug === p.slug) + 1;

  return (
    <>
      <article className="relative">
        {/* Hero */}
        <div className="relative border-b border-[var(--line)] overflow-hidden">
          <div className="absolute inset-0 cad-grid pointer-events-none opacity-80" />

          <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 pt-10 lg:pt-14 pb-14 lg:pb-20">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase text-fg-mute hover:text-accent accent-underline mb-12"
            >
              <ChevronLeft size={14} />
              Catalog
            </Link>

            {/* Doc header bar */}
            <div className="flex flex-wrap items-center gap-3 mb-8 mono text-[10px] tracking-[0.22em] uppercase">
              <span className="text-accent">SPEC-{String(index).padStart(3, "0")}</span>
              <span className="w-6 h-px bg-[var(--line-strong)]" />
              <span className="text-fg-mute">{p.family}</span>
              <span className="text-fg-dim">·</span>
              <span className="text-fg-mute">{p.category}</span>
              <span className="text-fg-dim">·</span>
              <span className="text-fg-mute">STD {p.standardFamily}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-7">
                <h1 className="display-tight text-4xl md:text-6xl lg:text-7xl leading-[0.95]">
                  {p.name}
                </h1>
                <p className="mt-8 text-lg lg:text-xl text-fg-soft leading-relaxed max-w-2xl">
                  {p.tagline}
                </p>

                {/* CTA strip */}
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappEnquiryUrl(p.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle size={14} />
                    WhatsApp Enquiry
                  </a>
                  <Link
                    href={`/contact?product=${encodeURIComponent(p.name)}`}
                    className="btn-ghost"
                  >
                    <Mail size={14} />
                    Request Quote
                  </Link>
                  <a
                    href={`mailto:${company.contact.china.email}?subject=Enquiry: ${encodeURIComponent(p.name)}`}
                    className="mono text-[11px] tracking-[0.18em] uppercase text-fg-mute hover:text-accent accent-underline ml-1"
                  >
                    {company.contact.china.email}
                  </a>
                </div>
              </div>

              {/* Schematic panel */}
              <div className="lg:col-span-5">
                <SchematicPanel product={p} />
              </div>
            </div>
          </div>
        </div>

        {/* Description block */}
        <div className="border-b border-[var(--line)]">
          <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <SectionLabel code="01" label="Overview" />
            <p className="lg:col-span-9 display text-2xl lg:text-3xl leading-[1.35] max-w-4xl text-fg-soft">
              {p.description}
            </p>
          </div>
        </div>

        {/* Variants table */}
        <div className="border-b border-[var(--line)] bg-bg-2/40">
          <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-3">
              <SectionLabel code="02" label="Variants" inline />
              <p className="mt-3 text-sm text-fg-mute leading-relaxed">
                Every pressure class, type and standard we manufacture for this family.
              </p>
              <a
                href={`mailto:${company.contact.china.email}?subject=Spec sheet request: ${encodeURIComponent(p.name)}`}
                className="mt-6 inline-flex items-center gap-2 mono text-[11px] tracking-[0.18em] uppercase text-fg-mute hover:text-accent accent-underline"
              >
                <Download size={13} /> Spec sheet (PDF)
              </a>
            </div>
            <div className="lg:col-span-9">
              <div className="border border-[var(--line-strong)] bg-bg">
                {/* Header row */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 mono text-[10px] tracking-[0.2em] uppercase text-fg-dim border-b border-[var(--line)] bg-bg-2">
                  <div className="col-span-3">Class · Pressure</div>
                  <div className="col-span-5">Types</div>
                  <div className="col-span-2">Sizes</div>
                  <div className="col-span-2">Standard</div>
                </div>
                {p.variants.map((v, i) => (
                  <div
                    key={v.rating}
                    className={`grid grid-cols-12 gap-4 px-5 py-5 items-baseline ${
                      i !== 0 ? "border-t border-[var(--line)]" : ""
                    } hover:bg-bg-2/60 transition-colors`}
                  >
                    <div className="col-span-12 md:col-span-3 display text-xl text-fg">
                      {v.rating}
                    </div>
                    <div className="col-span-12 md:col-span-5">
                      <div className="flex flex-wrap gap-1">
                        {v.types.map((t) => (
                          <span
                            key={t}
                            className="mono text-[10px] tracking-[0.12em] uppercase text-fg-soft border border-[var(--line-strong)] px-1.5 py-0.5"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {v.note && (
                        <p className="mt-2 text-xs text-fg-dim mono">// {v.note}</p>
                      )}
                    </div>
                    <div className="col-span-6 md:col-span-2 mono text-sm text-fg">
                      {v.sizeRange}
                    </div>
                    <div className="col-span-6 md:col-span-2 mono text-[11px] text-fg-mute">
                      {v.standards.join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Materials & faces */}
        <div className="border-b border-[var(--line)]">
          <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <SectionLabel code="03" label="Materials & Finish" />
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="display text-2xl mb-5">Materials offered</h3>
                <ul className="border-t border-[var(--line)]">
                  {p.materials.map((m) => (
                    <li
                      key={m}
                      className="flex items-baseline gap-3 mono text-[13px] text-fg-soft border-b border-[var(--line)] py-3"
                    >
                      <span className="text-accent text-xs">▸</span>
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="display text-2xl mb-5">Face / Finish options</h3>
                <ul className="border-t border-[var(--line)]">
                  {(p.faces ?? ["—"]).map((f) => (
                    <li
                      key={f}
                      className="flex items-baseline gap-3 mono text-[13px] text-fg-soft border-b border-[var(--line)] py-3"
                    >
                      <span className="text-accent text-xs">▸</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <h3 className="display text-2xl mb-5 mt-10">Industries served</h3>
                <div className="flex flex-wrap gap-1.5">
                  {p.industries.map((i) => (
                    <span
                      key={i}
                      className="mono text-[10px] tracking-[0.15em] uppercase text-fg-soft border border-[var(--line-strong)] px-2 py-1"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-b border-[var(--line)]">
          <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24">
            <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
              <div>
                <SectionLabel code="04" label={`Also in ${p.family}`} />
                <h2 className="display-tight text-3xl lg:text-5xl mt-6">
                  You might also <span className="text-accent">specify</span>.
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/products/${r.slug}`}
                  className="group bg-bg-2 border border-[var(--line)] hover:border-[var(--line-hot)] hover:bg-bg-3 p-6 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="mono text-[10px] tracking-[0.22em] uppercase text-accent">
                      {r.standardFamily}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-fg-dim group-hover:text-accent transition-colors"
                    />
                  </div>
                  <h3 className="display text-2xl mt-6 leading-tight text-fg">
                    {r.name}
                  </h3>
                  <p className="mt-3 text-sm text-fg-mute line-clamp-2">
                    {r.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/* ============================ Helpers ============================ */

function SectionLabel({
  code,
  label,
  inline,
}: {
  code: string;
  label: string;
  inline?: boolean;
}) {
  return (
    <div className={inline ? "" : "lg:col-span-3"}>
      <div className="flex items-center gap-3 mono text-[10px] tracking-[0.22em] uppercase">
        <span className="text-accent">{code}</span>
        <span className="w-6 h-px bg-[var(--line-strong)]" />
        <span className="text-fg-mute">{label}</span>
      </div>
    </div>
  );
}

function SchematicPanel({ product }: { product: ReturnType<typeof getProduct> }) {
  if (!product) return null;

  return (
    <div className="relative aspect-square bg-bg-2 border border-[var(--line-strong)] overflow-hidden">
      <div className="absolute inset-0 cad-grid-fine" />

      {/* Corner brackets */}
      <Corner pos="tl" />
      <Corner pos="tr" />
      <Corner pos="bl" />
      <Corner pos="br" />

      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" fill="none">
        {product.family === "Flanges" && <FlangeSchematic />}
        {product.family === "Fittings" && <FittingSchematic />}
        {product.family === "Pipes" && <PipeSchematic />}
      </svg>

      {/* Labels overlay */}
      <div className="absolute top-3 left-3 mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
        FIG.01 · {product.standardFamily}
      </div>
      <div className="absolute bottom-3 right-3 mono text-[10px] tracking-[0.22em] uppercase text-accent">
        {product.variants[0]?.rating ?? "—"}
      </div>
      <div className="absolute bottom-3 left-3 mono text-[10px] tracking-[0.05em] text-fg-mute">
        {product.variants[0]?.sizeRange}
      </div>
    </div>
  );
}

function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const base = "absolute w-4 h-4 border-accent/60 pointer-events-none";
  const map = {
    tl: "top-0 left-0 border-t border-l",
    tr: "top-0 right-0 border-t border-r",
    bl: "bottom-0 left-0 border-b border-l",
    br: "bottom-0 right-0 border-b border-r",
  };
  return <div className={`${base} ${map[pos]}`} />;
}

function FlangeSchematic() {
  return (
    <g>
      <g stroke="var(--accent)" strokeOpacity="0.18" strokeDasharray="2 4">
        <line x1="0" y1="200" x2="400" y2="200" />
        <line x1="200" y1="0" x2="200" y2="400" />
      </g>
      <circle cx="200" cy="200" r="155" stroke="var(--accent)" strokeOpacity="0.35" />
      <circle cx="200" cy="200" r="125" stroke="var(--accent)" strokeOpacity="0.6" />
      <circle cx="200" cy="200" r="80" stroke="var(--accent)" strokeOpacity="0.35" />
      <circle cx="200" cy="200" r="52" fill="var(--bg)" stroke="var(--accent)" strokeOpacity="0.9" />
      <circle cx="200" cy="200" r="4" fill="var(--accent)" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const x = 200 + Math.cos(a) * 140;
        const y = 200 + Math.sin(a) * 140;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.25" />
            <circle cx={x} cy={y} r="3" fill="var(--accent)" />
          </g>
        );
      })}
    </g>
  );
}

function FittingSchematic() {
  return (
    <g>
      <g stroke="var(--accent)" strokeOpacity="0.18" strokeDasharray="2 4">
        <line x1="0" y1="200" x2="400" y2="200" />
        <line x1="200" y1="0" x2="200" y2="400" />
      </g>
      <path
        d="M40 180 H200 Q240 180 240 220 V380"
        stroke="var(--bg-4)"
        strokeWidth="56"
        fill="none"
      />
      <path
        d="M40 180 H200 Q240 180 240 220 V380"
        stroke="var(--accent)"
        strokeOpacity="0.95"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M40 220 H180 Q200 220 200 240 V380"
        stroke="var(--accent)"
        strokeOpacity="0.4"
        strokeDasharray="3 3"
        fill="none"
      />
      <circle cx="40" cy="180" r="9" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="240" cy="380" r="9" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="200" cy="220" r="3" fill="var(--accent)" />
      <text x="260" y="208" fill="var(--accent)" fontSize="11" fontFamily="monospace">
        90° LR
      </text>
      <text x="60" y="158" fill="var(--fg-mute)" fontSize="10" fontFamily="monospace">
        Ø nominal
      </text>
    </g>
  );
}

function PipeSchematic() {
  return (
    <g>
      <rect x="40" y="160" width="320" height="80" fill="var(--bg-4)" />
      <rect x="40" y="160" width="320" height="80" stroke="var(--accent)" strokeOpacity="0.9" strokeWidth="1.25" fill="none" />
      <line x1="40" y1="200" x2="360" y2="200" stroke="var(--accent)" strokeOpacity="0.4" strokeDasharray="4 4" />
      <ellipse cx="40" cy="200" rx="7" ry="40" stroke="var(--accent)" strokeOpacity="0.5" fill="none" />
      <ellipse cx="360" cy="200" rx="7" ry="40" stroke="var(--accent)" strokeOpacity="0.5" fill="none" />
      <line x1="40" y1="120" x2="40" y2="280" stroke="var(--fg-dim)" strokeOpacity="0.45" />
      <line x1="360" y1="120" x2="360" y2="280" stroke="var(--fg-dim)" strokeOpacity="0.45" />
      <line x1="40" y1="130" x2="360" y2="130" stroke="var(--fg-dim)" strokeOpacity="0.45" />
      <polygon points="46,127 46,133 40,130" fill="var(--fg-mute)" />
      <polygon points="354,127 354,133 360,130" fill="var(--fg-mute)" />
      <text x="200" y="122" fill="var(--fg-mute)" fontSize="11" fontFamily="monospace" textAnchor="middle">
        L = nominal
      </text>
      <text x="200" y="270" fill="var(--accent)" fontSize="11" fontFamily="monospace" textAnchor="middle">
        SCH 5 — XXS
      </text>
    </g>
  );
}
