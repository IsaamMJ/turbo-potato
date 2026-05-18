"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, ArrowUpRight } from "lucide-react";

export function ContactForm() {
  const params = useSearchParams();
  const initialProduct = params.get("product") ?? "";
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="bg-bg-2 border border-[var(--line-hot)] p-8 lg:p-10 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 100% 0%, rgba(122,224,195,0.12), transparent 60%)",
          }}
        />
        <div className="relative">
          <div className="w-10 h-10 border border-accent bg-accent/10 flex items-center justify-center mb-6">
            <Check className="text-accent" size={18} />
          </div>
          <div className="flex items-center gap-3 mono text-[10px] tracking-[0.22em] uppercase mb-3">
            <span className="text-accent">STATUS · 200</span>
            <span className="w-6 h-px bg-[var(--line-strong)]" />
            <span className="text-fg-mute">ACK ENQUIRY</span>
          </div>
          <h3 className="display-tight text-3xl mb-3">Enquiry received.</h3>
          <p className="text-fg-soft max-w-md leading-relaxed">
            Thank you. Our sales team will reply within 24 hours. For faster
            response, message us on WhatsApp.
          </p>
          <p className="mt-6 mono text-[10px] tracking-[0.18em] uppercase text-fg-dim">
            // prototype: form not yet wired to a backend
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        <Field label="Full name" name="name" required />
        <Field label="Company" name="company" required />
        <Field label="Work email" name="email" type="email" required />
        <Field label="Phone / WhatsApp" name="phone" />
      </div>
      <Field
        label="Product / standard of interest"
        name="product"
        defaultValue={initialProduct}
      />
      <FieldArea
        label="Specifications, quantity, delivery port"
        name="message"
        required
        rows={6}
      />

      <div className="flex items-center gap-2 pt-2">
        <input
          type="checkbox"
          id="urgent"
          name="urgent"
          className="w-4 h-4 accent-[var(--accent)]"
        />
        <label htmlFor="urgent" className="text-sm text-fg-soft">
          This is urgent — reply on WhatsApp first.
        </label>
      </div>

      <button type="submit" className="btn-primary">
        Send Enquiry
        <ArrowUpRight size={14} />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="block mono text-[10px] tracking-[0.22em] uppercase text-fg-dim mb-2">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="field-input"
      />
    </label>
  );
}

function FieldArea({
  label,
  name,
  required,
  rows = 4,
}: {
  label: string;
  name: string;
  required?: boolean;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="block mono text-[10px] tracking-[0.22em] uppercase text-fg-dim mb-2">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <textarea
        name={name}
        required={required}
        rows={rows}
        className="field-input resize-none"
      />
    </label>
  );
}
