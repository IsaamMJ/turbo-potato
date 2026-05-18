"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

const families = ["All", "Flanges", "Fittings", "Pipes"] as const;
const standardFamilies = ["All", "ANSI", "ASME", "DIN", "BS", "JIS", "Multiple"];

export function ProductsBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const initialFamily = (params.get("family") as (typeof families)[number]) ?? "All";
  const [family, setFamily] = useState<(typeof families)[number]>(
    families.includes(initialFamily) ? initialFamily : "All",
  );
  const [stdFamily, setStdFamily] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (family !== "All" && p.family !== family) return false;
      if (stdFamily !== "All" && p.standardFamily !== stdFamily) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = (
          p.name +
          " " +
          p.tagline +
          " " +
          p.variants.flatMap((v) => [...v.standards, ...v.types]).join(" ")
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [family, stdFamily, query]);

  function updateFamily(f: (typeof families)[number]) {
    setFamily(f);
    const sp = new URLSearchParams(params.toString());
    if (f === "All") sp.delete("family");
    else sp.set("family", f);
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  return (
    <section className="relative pb-32">
      {/* Filter bar */}
      <div className="sticky top-16 z-30 bg-[rgba(10,11,13,0.88)] backdrop-blur-xl border-y border-[var(--line)] mb-10">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-4">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mono text-[10px] tracking-[0.22em] uppercase text-fg-dim mr-2">
                Family
              </span>
              {families.map((f) => (
                <button
                  key={f}
                  onClick={() => updateFamily(f)}
                  className={`mono text-[10px] tracking-[0.18em] uppercase px-3 py-1.5 border transition-colors duration-200 ${
                    family === f
                      ? "bg-accent text-bg border-accent"
                      : "border-[var(--line-strong)] text-fg-soft hover:border-accent hover:text-accent"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mono text-[10px] tracking-[0.22em] uppercase text-fg-dim mr-2">
                Standard
              </span>
              {standardFamilies.map((s) => (
                <button
                  key={s}
                  onClick={() => setStdFamily(s)}
                  className={`mono text-[10px] tracking-[0.18em] uppercase px-3 py-1.5 border transition-colors duration-200 ${
                    stdFamily === s
                      ? "bg-accent text-bg border-accent"
                      : "border-[var(--line-strong)] text-fg-soft hover:border-accent hover:text-accent"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="lg:max-w-[260px] w-full relative">
              <Search
                size={13}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-fg-dim"
              />
              <input
                type="search"
                placeholder="search size · grade · standard"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="field-input pl-6 mono text-[12px] tracking-[0.05em]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="flex items-baseline justify-between mb-6 mono text-[10px] tracking-[0.22em] uppercase">
          <span className="text-fg-mute">
            <span className="text-accent">{String(filtered.length).padStart(2, "0")}</span> /{" "}
            {String(products.length).padStart(2, "0")} results
          </span>
          <span className="text-fg-dim">grid · 4-col</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-32 text-center border border-[var(--line)] bg-bg-2">
            <p className="display text-4xl mb-4">No matches.</p>
            <p className="text-fg-mute mono text-xs tracking-[0.2em] uppercase">
              Clear a filter or search a standard name.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
