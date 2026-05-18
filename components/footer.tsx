import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/lib/products";

export function Footer() {
  return (
    <footer className="relative z-10 bg-bg border-t border-[var(--line-strong)] mt-24">
      {/* Top schematic strip */}
      <div className="relative border-b border-[var(--line)] overflow-hidden">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">[ END_OF_DOC ] · file://ostar/spec-sheet</p>
            <h2 className="display text-4xl md:text-6xl lg:text-7xl text-fg">
              Specify the standard.
              <br />
              <span className="text-accent">Receive the forge.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6 flex flex-col gap-5">
            <p className="text-fg-soft leading-relaxed text-[15px] max-w-md">
              Quotes within 24 hours. We match standard, grade and schedule,
              then ship to any port.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary">
                Request Quote
                <ArrowUpRight size={14} />
              </Link>
              <Link href="/products" className="btn-ghost">
                Browse Catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Dimension ruler */}
        <div className="absolute inset-x-0 bottom-0 h-3 border-t border-[var(--line)] flex">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 border-l border-[var(--line)] ${
                i % 5 === 0 ? "h-3" : "h-1.5"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 pt-16 pb-10">
        {/* Detail grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-16 border-b border-[var(--line)]">
          <FooterCol title="// Catalog">
            <Link href="/products?family=Flanges" className="hover:text-fg">Flanges</Link>
            <Link href="/products?family=Fittings" className="hover:text-fg">Fittings</Link>
            <Link href="/products?family=Pipes" className="hover:text-fg">Pipes</Link>
            <Link href="/products" className="hover:text-fg">All Products</Link>
          </FooterCol>
          <FooterCol title="// Company">
            <Link href="/about" className="hover:text-fg">About OSTAR</Link>
            <Link href="/about#certifications" className="hover:text-fg">Certifications</Link>
            <Link href="/about#history" className="hover:text-fg">History</Link>
            <Link href="/contact" className="hover:text-fg">Contact</Link>
          </FooterCol>
          <FooterCol title="// Dubai">
            <span>{company.contact.dubai.company}</span>
            <span>{company.contact.dubai.address}</span>
          </FooterCol>
          <FooterCol title="// China Factory">
            <span>{company.contact.china.company}</span>
            <span>{company.contact.china.address}</span>
            <span className="mono text-accent">{company.contact.china.email}</span>
          </FooterCol>
        </div>

        {/* Wordmark + legal */}
        <div className="pt-10 flex flex-col gap-10">
          <div className="flex items-baseline justify-between gap-6 flex-wrap">
            <div className="display-tight text-[64px] md:text-[120px] lg:text-[180px] leading-none tracking-tighter -ml-1 flex items-baseline gap-4">
              <span className="text-fg">OSTAR</span>
              <span className="text-accent">/GRP</span>
            </div>
            <div className="mono text-[10px] tracking-[0.25em] uppercase text-fg-dim space-y-1 text-right">
              <div>LAT 38.0686° N</div>
              <div>LNG 117.1116° E</div>
              <div>·· Mengcun, Hebei</div>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--line)] flex flex-col md:flex-row justify-between gap-4 mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
            <span>© {new Date().getFullYear()} OSTAR Group · All rights reserved.</span>
            <span>ISO · TÜV · CE · API 6L · DNV · PED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="mono text-[10px] tracking-[0.25em] uppercase text-fg-dim mb-2">
        {title}
      </h3>
      <div className="flex flex-col gap-2.5 text-[14px] text-fg-mute">
        {children}
      </div>
    </div>
  );
}
