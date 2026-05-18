import Link from "next/link";
import { ArrowUpRight, MessageCircle, ShieldCheck, Factory, Globe2, Gauge } from "lucide-react";
import { Marquee } from "@/components/marquee";
import { ProductCard } from "@/components/product-card";
import { SchematicHero } from "@/components/schematic-hero";
import { products, company, whatsappEnquiryUrl } from "@/lib/products";

const featuredSlugs = [
  "ansi-b16-5-flanges",
  "din-flanges",
  "butt-weld-elbows-returns",
  "seamless-welded-pipes",
];

export default function Home() {
  const featured = featuredSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean) as typeof products;

  return (
    <>
      <Hero />
      <IndustriesStrip />
      <FamiliesBlock />
      <FeaturedBlock products={featured} />
      <NumbersBlock />
      <CertsBlock />
      <CtaBlock />
    </>
  );
}

/* ============================== HERO ============================== */

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)]">
      {/* CAD grid background */}
      <div className="absolute inset-0 cad-grid pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(122,224,195,0.06), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 pt-14 lg:pt-20 pb-20 lg:pb-28">
        {/* Top spec bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-14 lg:mb-20 mono text-[10px] tracking-[0.3em] uppercase text-fg-dim">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-accent blink" />
              SYSTEM ONLINE
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">EST. 1998 · MENGCUN, HEBEI</span>
          </div>
          <div className="flex items-center gap-4">
            <span>ISO·TÜV·CE·API 6L·DNV</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">REV 2026.01</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-7">
              <span className="dim-tag">[ HIGH-PRESSURE / FORGED ]</span>
              <span className="mono text-[10px] tracking-[0.2em] uppercase text-fg-dim">
                · No. 001
              </span>
            </div>

            <h1 className="display-tight text-[12vw] sm:text-[10vw] lg:text-[88px] xl:text-[108px] leading-[0.9] tracking-tight">
              Specified to
              <br />
              the standard.
              <br />
              <span className="text-accent">Forged to the spec.</span>
            </h1>

            <p className="mt-10 text-lg lg:text-xl text-fg-soft leading-relaxed max-w-xl">
              ANSI, ASME, DIN, BS, JIS — manufactured under one roof since 1998.
              OSTAR Group supplies forged high-pressure flanges and pipe fittings
              to Oil &amp; Gas, Petrochemical, Marine and Power projects in {" "}
              <span className="text-fg">{company.markets.slice(0, 4).join(", ")}</span> and worldwide.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                Browse Catalog
                <ArrowUpRight size={14} />
              </Link>
              <a
                href={whatsappEnquiryUrl("Quick enquiry from website")}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <MessageCircle size={14} />
                WhatsApp Sales
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <SchematicHero />
          </div>
        </div>

        {/* Spec stat strip */}
        <div className="mt-20 lg:mt-28 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)]">
          <Stat value="28" suffix="yrs" label="Manufacturing" code="T-001" />
          <Stat value="880K" suffix="m²" label="Factory area" code="T-002" />
          <Stat value="2.5K" suffix="t/mo" label="Production capacity" code="T-003" />
          <Stat value="30K" suffix="t" label="Export award 2016" code="T-004" />
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  suffix,
  label,
  code,
}: {
  value: string;
  suffix: string;
  label: string;
  code: string;
}) {
  return (
    <div className="bg-bg p-6 lg:p-7 flex flex-col gap-4 relative group hover:bg-bg-2 transition-colors">
      <div className="flex items-center justify-between">
        <span className="mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
          {code}
        </span>
        <span className="w-1 h-1 bg-accent" />
      </div>
      <div className="flex items-baseline gap-1">
        <span className="display text-5xl lg:text-6xl text-fg">{value}</span>
        <span className="mono text-base lg:text-lg text-accent">{suffix}</span>
      </div>
      <span className="mono text-[10px] tracking-[0.22em] uppercase text-fg-mute">
        {label}
      </span>
    </div>
  );
}

/* ============================ INDUSTRIES ============================ */

function IndustriesStrip() {
  return (
    <div className="relative z-10">
      <Marquee
        items={[
          "Oil & Gas",
          "Petrochemical",
          "Marine & Shipbuilding",
          "Power Generation",
          "Construction",
          "Ocean Engineering",
        ]}
      />
    </div>
  );
}

/* ============================ FAMILIES ============================ */

function FamiliesBlock() {
  const families = [
    {
      code: "F-01",
      title: "Flanges",
      lede: "ANSI, ASME, DIN, BS, JIS · Class 75 → 1500 · PN6 → PN40.",
      tags: ["B16.5", "B16.47", "DIN 2533", "BS 4504", "JIS B2220"],
      href: "/products?family=Flanges",
    },
    {
      code: "F-02",
      title: "Fittings",
      lede: "Elbows, tees, crosses, reducers and caps to ASME B16.9 / B16.28.",
      tags: ["B16.9", "B16.28", "WPB", "WP304/316"],
      href: "/products?family=Fittings",
    },
    {
      code: "F-03",
      title: "Pipes",
      lede: 'Seamless and welded line pipe — 1/2" → 60", SCH5 → XXS.',
      tags: ["A53", "API 5L", "DIN 2448", "JIS G3454"],
      href: "/products?family=Pipes",
    },
  ];

  return (
    <section className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-24 lg:py-32">
        <SectionHeader code="/CAT-01" eyebrow="Product families" />
        <h2 className="display-tight text-4xl md:text-6xl lg:text-7xl max-w-3xl mt-6 mb-16">
          Three families. <span className="text-accent">Every standard.</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]">
          {families.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group bg-bg p-8 lg:p-10 flex flex-col justify-between min-h-[360px] hover:bg-bg-2 transition-colors duration-300 relative"
            >
              {/* Code marker */}
              <div className="absolute top-4 right-4 mono text-[10px] tracking-[0.22em] uppercase text-fg-dim group-hover:text-accent transition-colors">
                {f.code}
              </div>

              <div>
                <span className="mono text-[10px] tracking-[0.22em] uppercase text-accent">
                  // family
                </span>
                <h3 className="display-tight text-5xl lg:text-6xl mt-6 leading-[0.92]">
                  {f.title}
                </h3>
                <p className="mt-6 text-fg-mute leading-relaxed max-w-sm">
                  {f.lede}
                </p>
              </div>

              <div className="mt-10">
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {f.tags.map((t) => (
                    <span
                      key={t}
                      className="mono text-[10px] tracking-[0.12em] uppercase text-fg-soft border border-[var(--line-strong)] px-1.5 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-[var(--line)] pt-5">
                  <span className="mono text-[11px] tracking-[0.18em] uppercase text-fg group-hover:text-accent transition-colors">
                    View family →
                  </span>
                  <span className="w-9 h-9 border border-[var(--line-strong)] group-hover:border-accent group-hover:text-accent flex items-center justify-center transition-all">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ FEATURED ============================ */

function FeaturedBlock({ products }: { products: typeof import("@/lib/products").products }) {
  return (
    <section className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
          <div>
            <SectionHeader code="/CAT-02" eyebrow="Featured spec sheets" />
            <h2 className="display-tight text-4xl md:text-6xl lg:text-7xl max-w-2xl mt-6">
              What buyers <span className="text-accent">specify</span> most.
            </h2>
          </div>
          <Link
            href="/products"
            className="mono text-[11px] tracking-[0.18em] uppercase text-fg-soft hover:text-accent accent-underline flex items-center gap-2"
          >
            All products
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ NUMBERS ============================ */

function NumbersBlock() {
  const items = [
    { icon: Factory, code: "M-01", label: "Founded", value: "1998", note: "Hebei, China" },
    { icon: Gauge, code: "M-02", label: "Capacity", value: "2,500 t/mo", note: "Flanges + fittings" },
    { icon: Globe2, code: "M-03", label: "Markets", value: "30+ countries", note: "GCC · EU · Asia" },
    { icon: ShieldCheck, code: "M-04", label: "Certifications", value: "7", note: "ISO · TÜV · CE · API 6L · DNV" },
  ];
  return (
    <section className="relative bg-bg-2 border-b border-[var(--line)]">
      <div className="absolute inset-0 cad-grid pointer-events-none opacity-60" />
      <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 py-24 lg:py-32">
        <SectionHeader code="/STAT-01" eyebrow="Operating metrics" />
        <h2 className="display-tight text-4xl md:text-6xl lg:text-7xl max-w-3xl mt-6 mb-16">
          Two decades of forged steel —
          <br />
          at <span className="text-accent">scale</span>.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)]">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.code}
                className="bg-bg-2 p-7 lg:p-8 flex flex-col gap-5 hover:bg-bg-3 transition-colors relative"
              >
                <div className="flex items-start justify-between">
                  <Icon size={20} className="text-accent" strokeWidth={1.4} />
                  <span className="mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
                    {it.code}
                  </span>
                </div>
                <div>
                  <div className="display-tight text-4xl lg:text-5xl">{it.value}</div>
                  <div className="mt-2 mono text-[10px] tracking-[0.22em] uppercase text-fg-mute">
                    {it.label}
                  </div>
                  <div className="mt-1.5 text-sm text-fg-mute">{it.note}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================ CERTIFICATIONS ============================ */

function CertsBlock() {
  return (
    <section id="certifications" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-24 lg:py-32">
        <SectionHeader code="/QA-01" eyebrow="Credentials" />
        <h2 className="display-tight text-4xl md:text-6xl lg:text-7xl max-w-3xl mt-6 mb-16">
          Audited, certified, <span className="text-accent">documented</span>.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]">
          {company.certifications.map((c, i) => (
            <div key={i} className="bg-bg p-7 flex items-start gap-4 hover:bg-bg-2 transition-colors">
              <span className="mono text-[10px] tracking-[0.2em] text-accent mt-1.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="display text-lg leading-tight text-fg">{c}</h3>
                <p className="mt-3 mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
                  Third-party audited
                </p>
              </div>
              <div className="ml-auto">
                <ShieldCheck size={16} className="text-accent/50" strokeWidth={1.5} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ CTA ============================ */

function CtaBlock() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="relative bg-bg-2 border border-[var(--line-strong)] p-10 lg:p-16 overflow-hidden">
          <div className="absolute inset-0 cad-grid pointer-events-none opacity-50" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 90% 50%, rgba(122,224,195,0.12), transparent 60%)",
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <span className="mono text-[10px] tracking-[0.25em] uppercase text-accent mb-6 inline-block">
                /// READY TO SPECIFY
              </span>
              <h2 className="display-tight text-4xl md:text-6xl lg:text-7xl leading-[0.92]">
                Send your tender,
                <br />
                <span className="text-accent">quote in 24 hours.</span>
              </h2>
              <p className="mt-6 text-fg-soft max-w-md">
                Match standard, grade, schedule. Ship to any port.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <Link href="/contact" className="btn-primary">
                Request Quote
                <ArrowUpRight size={14} />
              </Link>
              <a
                href={whatsappEnquiryUrl("General enquiry")}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ Helpers ============================ */

function SectionHeader({ code, eyebrow }: { code: string; eyebrow: string }) {
  return (
    <div className="flex items-center gap-3 mono text-[10px] tracking-[0.25em] uppercase">
      <span className="text-accent">{code}</span>
      <span className="w-8 h-px bg-[var(--line-strong)]" />
      <span className="text-fg-mute">{eyebrow}</span>
    </div>
  );
}
