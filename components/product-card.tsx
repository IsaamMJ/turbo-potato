"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const ratings = product.variants.map((v) => v.rating).slice(0, 4);
  const variantCount = product.variants.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.05, ease: [0.2, 0.7, 0.1, 1] }}
      className="h-full"
    >
      <Link
        href={`/products/${product.slug}`}
        className="group block relative bg-bg-2 border border-[var(--line)] hover:border-[var(--line-hot)] hover:bg-bg-3 overflow-hidden h-full transition-all duration-300"
      >
        {/* Schematic block */}
        <div className="aspect-[5/4] relative overflow-hidden border-b border-[var(--line)] cad-grid-fine bg-bg">
          <ProductIllustration family={product.family} />

          {/* Top-left tag */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="mono text-[10px] tracking-[0.18em] uppercase text-accent bg-bg/85 backdrop-blur border border-[var(--line-hot)] px-2 py-1">
              {product.standardFamily}
            </span>
          </div>

          {/* Top-right index */}
          <div className="absolute top-3 right-3 mono text-[10px] tracking-[0.18em] uppercase text-fg-dim">
            {String(index + 1).padStart(3, "0")}
          </div>

          {/* Bottom-left dimension */}
          <div className="absolute bottom-3 left-3 mono text-[10px] tracking-[0.05em] text-fg-dim">
            {product.variants[0]?.sizeRange ?? "—"}
          </div>

          {/* Hover arrow */}
          <div className="absolute bottom-3 right-3 w-8 h-8 border border-[var(--line-strong)] bg-bg/85 backdrop-blur flex items-center justify-center text-fg-mute opacity-0 group-hover:opacity-100 group-hover:border-accent group-hover:text-accent transition-all duration-300">
            <ArrowUpRight size={14} />
          </div>
        </div>

        {/* Text */}
        <div className="p-5 lg:p-6 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="display text-[20px] lg:text-[22px] leading-[1.05] text-fg">
              {product.name}
            </h3>
          </div>
          <p className="text-[13.5px] text-fg-mute leading-relaxed line-clamp-2">
            {product.tagline}
          </p>

          {/* Spec strip */}
          <div className="mt-2 pt-3 border-t border-[var(--line)] flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1">
              {ratings.slice(0, 3).map((r) => (
                <span
                  key={r}
                  className="mono text-[9.5px] tracking-[0.12em] uppercase text-fg-soft border border-[var(--line-strong)] px-1.5 py-0.5"
                >
                  {r}
                </span>
              ))}
              {ratings.length > 3 && (
                <span className="mono text-[9.5px] tracking-[0.12em] text-fg-dim px-1.5 py-0.5">
                  +{ratings.length - 3}
                </span>
              )}
            </div>
            <span className="mono text-[10px] tracking-[0.12em] text-fg-dim shrink-0">
              {variantCount} var.
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ProductIllustration({ family }: { family: Product["family"] }) {
  if (family === "Flanges") {
    return (
      <svg
        viewBox="0 0 400 320"
        className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
        fill="none"
        stroke="currentColor"
      >
        <g className="text-fg-dim">
          {/* Dimension lines */}
          <line x1="30" y1="160" x2="80" y2="160" strokeOpacity="0.45" strokeWidth="0.75" />
          <line x1="320" y1="160" x2="370" y2="160" strokeOpacity="0.45" strokeWidth="0.75" />
          <line x1="80" y1="155" x2="80" y2="165" strokeOpacity="0.45" />
          <line x1="320" y1="155" x2="320" y2="165" strokeOpacity="0.45" />
          <text x="200" y="44" fill="currentColor" fillOpacity="0.5" fontSize="9" fontFamily="monospace" textAnchor="middle">Ø 240</text>
          <line x1="80" y1="50" x2="180" y2="50" strokeOpacity="0.4" />
          <line x1="220" y1="50" x2="320" y2="50" strokeOpacity="0.4" />
        </g>

        {/* Flange body */}
        <g className="text-accent">
          <circle cx="200" cy="160" r="118" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="200" cy="160" r="92" strokeOpacity="0.7" strokeWidth="1" />
          <circle cx="200" cy="160" r="58" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="200" cy="160" r="36" strokeOpacity="0.9" strokeWidth="1.25" />
          <circle cx="200" cy="160" r="3" fill="currentColor" />
        </g>

        {/* Bolt holes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 8;
          const x = 200 + Math.cos(a) * 105;
          const y = 160 + Math.sin(a) * 105;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="6" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1" />
              <circle cx={x} cy={y} r="2" fill="var(--accent)" />
            </g>
          );
        })}

        {/* Cross-hairs */}
        <g stroke="var(--accent)" strokeOpacity="0.25" strokeDasharray="2 4">
          <line x1="200" y1="20" x2="200" y2="300" />
          <line x1="40" y1="160" x2="360" y2="160" />
        </g>
      </svg>
    );
  }

  if (family === "Fittings") {
    return (
      <svg
        viewBox="0 0 400 320"
        className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
        fill="none"
        stroke="currentColor"
      >
        {/* Pipe path */}
        <path
          d="M30 140 H170 Q210 140 210 180 V300"
          stroke="var(--bg-4)"
          strokeWidth="44"
          strokeLinecap="butt"
        />
        <path
          d="M30 140 H170 Q210 140 210 180 V300"
          stroke="var(--accent)"
          strokeOpacity="0.95"
          strokeWidth="1.25"
          fill="none"
        />
        <path
          d="M30 180 H150 Q170 180 170 200 V300"
          stroke="var(--accent)"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="3 3"
          fill="none"
        />
        <path
          d="M30 100 H190 Q250 100 250 160 V300"
          stroke="var(--accent)"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="3 3"
          fill="none"
        />

        {/* Joint markers */}
        <circle cx="30" cy="140" r="7" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.25" />
        <circle cx="210" cy="300" r="7" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.25" />

        {/* Center of bend */}
        <circle cx="170" cy="180" r="2" fill="var(--accent)" />
        <line x1="170" y1="180" x2="210" y2="180" stroke="var(--accent)" strokeOpacity="0.35" strokeDasharray="2 2" />
        <line x1="210" y1="140" x2="210" y2="180" stroke="var(--accent)" strokeOpacity="0.35" strokeDasharray="2 2" />

        <text x="260" y="172" fill="var(--accent)" fontSize="10" fontFamily="monospace">90° LR</text>
        <text x="60" y="125" fill="currentColor" fillOpacity="0.45" fontSize="9" fontFamily="monospace">B16.9</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 320"
      className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
      fill="none"
      stroke="currentColor"
    >
      <g>
        <rect x="30" y="130" width="340" height="60" fill="var(--bg-4)" fillOpacity="0.6" />
        <rect x="30" y="130" width="340" height="60" stroke="var(--accent)" strokeOpacity="0.85" strokeWidth="1" />
        <line x1="30" y1="160" x2="370" y2="160" stroke="var(--accent)" strokeOpacity="0.35" strokeDasharray="3 4" />

        {/* End caps */}
        <ellipse cx="30" cy="160" rx="5" ry="30" stroke="var(--accent)" strokeOpacity="0.6" />
        <ellipse cx="370" cy="160" rx="5" ry="30" stroke="var(--accent)" strokeOpacity="0.6" />

        {/* Dimension lines */}
        <line x1="30" y1="100" x2="30" y2="220" stroke="currentColor" strokeOpacity="0.35" />
        <line x1="370" y1="100" x2="370" y2="220" stroke="currentColor" strokeOpacity="0.35" />
        <line x1="30" y1="106" x2="370" y2="106" stroke="currentColor" strokeOpacity="0.35" />
        <polygon points="36,103 36,109 30,106" fill="currentColor" fillOpacity="0.45" />
        <polygon points="364,103 364,109 370,106" fill="currentColor" fillOpacity="0.45" />
        <text x="200" y="98" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="monospace" textAnchor="middle">L = nominal</text>

        <text x="200" y="248" fill="var(--accent)" fontSize="10" fontFamily="monospace" textAnchor="middle">SCH 5 — XXS</text>
      </g>
    </svg>
  );
}
