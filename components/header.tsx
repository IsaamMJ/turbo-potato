"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { whatsappEnquiryUrl } from "@/lib/products";

const nav = [
  { href: "/", label: "Index" },
  { href: "/products", label: "Catalog" },
  { href: "/about", label: "Company" },
  { href: "/contact", label: "Enquire" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(10,11,13,0.78)] backdrop-blur-xl border-b border-[var(--line)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="h-16 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0"
            aria-label="OSTAR Group home"
          >
            <Wordmark />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="mono text-[11px] tracking-[0.18em] uppercase text-fg-mute hover:text-fg px-3 py-2 transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <span className="mono text-[10px] tracking-[0.25em] uppercase text-fg-dim flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent blink" />
              Quoting · 24h SLA
            </span>
            <a
              href={whatsappEnquiryUrl("General enquiry")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 mono text-[10px] tracking-[0.2em] uppercase text-bg bg-accent border border-accent hover:bg-[#93EBD2] transition-colors"
            >
              <MessageCircle size={13} strokeWidth={2.25} />
              WhatsApp
            </a>
          </div>

          <button
            className="md:hidden p-2 -mr-2 text-fg"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-0 h-full w-[90%] max-w-sm bg-bg-2 border-l border-[var(--line-strong)] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-[var(--line)]">
              <Wordmark />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="p-2 -mr-2 text-fg"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="flex-1 flex flex-col p-6 gap-1">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="display text-4xl text-fg py-2"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="p-6 border-t border-[var(--line)]">
              <a
                href={whatsappEnquiryUrl("General enquiry")}
                target="_blank"
                rel="noreferrer"
                className="btn-primary w-full"
              >
                <MessageCircle size={14} />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Wordmark() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative w-7 h-7">
        <svg viewBox="0 0 28 28" className="w-full h-full" aria-hidden>
          <circle
            cx="14"
            cy="14"
            r="11"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <circle cx="14" cy="14" r="3.5" fill="var(--accent)" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            const x = 14 + Math.cos(a) * 8;
            const y = 14 + Math.sin(a) * 8;
            return <circle key={i} cx={x} cy={y} r="1.1" fill="var(--accent)" />;
          })}
        </svg>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="display text-[18px] tracking-tight text-fg">
          OSTAR
        </span>
        <span className="mono text-[9px] tracking-[0.3em] uppercase text-fg-dim">
          /GRP
        </span>
      </div>
    </div>
  );
}
