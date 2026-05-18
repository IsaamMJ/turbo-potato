"use client";

import { motion } from "motion/react";

/**
 * Animated CAD-style flange schematic.
 * Slow rotation; dimension lines + bolt holes drawn in on mount.
 */
export function SchematicHero() {
  const ringRadii = [220, 178, 140, 96, 56];
  const boltCount = 12;

  return (
    <div className="relative w-full aspect-square max-w-[560px] mx-auto select-none">
      {/* Corner brackets */}
      <Corner pos="tl" />
      <Corner pos="tr" />
      <Corner pos="bl" />
      <Corner pos="br" />

      {/* Top spec label */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 mono text-[10px] tracking-[0.3em] uppercase text-fg-dim flex items-center gap-3">
        <span className="block w-12 h-px bg-fg-dim/40" />
        FIG-001 · ANSI B16.5
        <span className="block w-12 h-px bg-fg-dim/40" />
      </div>

      {/* Bottom dimension label */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 mono text-[10px] tracking-[0.3em] uppercase text-accent flex items-center gap-3">
        <span className="block w-12 h-px bg-accent/40" />
        Ø 480 · CLASS 600
        <span className="block w-12 h-px bg-accent/40" />
      </div>

      <motion.svg
        viewBox="-260 -260 520 520"
        className="w-full h-full overflow-visible"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.2, 0.7, 0.1, 1] }}
      >
        {/* Outer crosshair */}
        <g stroke="var(--accent)" strokeOpacity="0.18" strokeDasharray="3 6">
          <line x1="-240" y1="0" x2="240" y2="0" />
          <line x1="0" y1="-240" x2="0" y2="240" />
        </g>

        {/* Slow-rotating rings group */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 80, ease: "linear", repeat: Infinity }}
          style={{ transformOrigin: "0 0" }}
        >
          {ringRadii.map((r, i) => (
            <circle
              key={r}
              cx="0"
              cy="0"
              r={r}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity={0.18 + i * 0.1}
              strokeWidth={i === 0 || i === 2 ? 1.25 : 0.75}
            />
          ))}

          {/* Inner bore highlight */}
          <circle cx="0" cy="0" r="56" fill="var(--bg-2)" stroke="var(--accent)" strokeOpacity="0.6" />
          <circle cx="0" cy="0" r="6" fill="var(--accent)" />

          {/* Tick marks every 30deg on outer ring */}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const x1 = Math.cos(a) * 220;
            const y1 = Math.sin(a) * 220;
            const x2 = Math.cos(a) * 232;
            const y2 = Math.sin(a) * 232;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--accent)"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
            );
          })}
        </motion.g>

        {/* Bolt circle — counter-rotates */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 120, ease: "linear", repeat: Infinity }}
          style={{ transformOrigin: "0 0" }}
        >
          <circle cx="0" cy="0" r="178" fill="none" stroke="var(--accent)" strokeOpacity="0.35" strokeDasharray="2 4" />
          {Array.from({ length: boltCount }).map((_, i) => {
            const a = (i / boltCount) * Math.PI * 2;
            const x = Math.cos(a) * 178;
            const y = Math.sin(a) * 178;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="10" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.2" />
                <circle cx={x} cy={y} r="3.5" fill="var(--accent)" />
              </g>
            );
          })}
        </motion.g>

        {/* Static dimension callouts */}
        <g stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="0.75">
          <line x1="-260" y1="0" x2="-244" y2="0" />
          <line x1="244" y1="0" x2="260" y2="0" />
          <line x1="0" y1="-260" x2="0" y2="-244" />
          <line x1="0" y1="244" x2="0" y2="260" />
        </g>

        {/* Labels (don't rotate) */}
        <g fontFamily="var(--font-geist-mono), monospace" fontSize="9" fill="var(--accent)">
          <text x="232" y="-228" fillOpacity="0.85">Ø-OD</text>
          <text x="190" y="-178" fillOpacity="0.7">Ø-BC</text>
          <text x="74" y="-46" fillOpacity="0.85">Ø-ID</text>
        </g>
      </motion.svg>

      {/* Floating dim tag (top right) */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="absolute top-[22%] right-[-12%] hidden md:block"
      >
        <div className="dim-tag">M24 × 12 BOLTS</div>
      </motion.div>

      {/* Floating dim tag (bottom left) */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="absolute bottom-[18%] left-[-10%] hidden md:block"
      >
        <div className="dim-tag">RF · 0.06″</div>
      </motion.div>
    </div>
  );
}

function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const base =
    "absolute w-5 h-5 border-accent/50 pointer-events-none";
  const map = {
    tl: "top-0 left-0 border-t border-l",
    tr: "top-0 right-0 border-t border-r",
    bl: "bottom-0 left-0 border-b border-l",
    br: "bottom-0 right-0 border-b border-r",
  };
  return <div className={`${base} ${map[pos]}`} />;
}
