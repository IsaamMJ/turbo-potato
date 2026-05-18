import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "./form";
import { MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import { company, whatsappEnquiryUrl } from "@/lib/products";

export const metadata: Metadata = {
  title: "Enquire — Contact OSTAR",
  description:
    "Request a quote, send a tender, or message us on WhatsApp. Dubai sales hub plus China manufacturing — quotes within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative border-b border-[var(--line)] overflow-hidden">
        <div className="absolute inset-0 cad-grid pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 10% 0%, rgba(122,224,195,0.08), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10 pt-14 lg:pt-20 pb-14 lg:pb-20">
          <div className="flex items-center gap-3 mono text-[10px] tracking-[0.3em] uppercase text-fg-dim mb-10">
            <span className="text-accent">/ENQUIRE</span>
            <span className="w-8 h-px bg-[var(--line-strong)]" />
            <span>RESPONSE SLA · 24H</span>
          </div>
          <h1 className="display-tight text-5xl md:text-7xl lg:text-[120px] leading-[0.9]">
            Send your
            <br />
            <span className="text-accent">tender.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-fg-soft leading-relaxed">
            Tell us your standard, grade, schedule and quantity. We&apos;ll come
            back with a quote and lead time within 24 hours.
          </p>
        </div>
      </section>

      {/* Quick CTAs */}
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]">
            <CtaCard
              code="C-01"
              icon={<MessageCircle size={20} className="text-accent" strokeWidth={1.5} />}
              title="WhatsApp"
              note="Fastest reply during GST hours"
              cta="Open chat"
              href={whatsappEnquiryUrl("General enquiry")}
              external
            />
            <CtaCard
              code="C-02"
              icon={<Mail size={20} className="text-accent" strokeWidth={1.5} />}
              title="Email"
              note={company.contact.china.email}
              cta="Send mail"
              href={`mailto:${company.contact.china.email}`}
            />
            <CtaCard
              code="C-03"
              icon={<Phone size={20} className="text-accent" strokeWidth={1.5} />}
              title="Phone"
              note={company.contact.china.phone}
              cta="Call now"
              href={`tel:${company.contact.china.phone.replace(/\s/g, "")}`}
            />
          </div>
        </div>
      </section>

      {/* Form + offices */}
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3 mono text-[10px] tracking-[0.22em] uppercase">
                  <span className="text-accent">01</span>
                  <span className="w-6 h-px bg-[var(--line-strong)]" />
                  <span className="text-fg-mute">Enquiry</span>
                </div>
              </div>
              <h2 className="lg:col-span-9 display-tight text-3xl lg:text-4xl">
                Send a <span className="text-accent">request for quote</span>.
              </h2>
            </div>
            <Suspense fallback={<div className="text-fg-mute mono text-xs">Loading form…</div>}>
              <ContactForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 space-y-10">
            <OfficeBlock
              code="02"
              title={company.contact.dubai.label}
              company={company.contact.dubai.company}
              address={company.contact.dubai.address}
            />

            <div className="border-t border-[var(--line)] pt-10">
              <OfficeBlock
                code="03"
                title={company.contact.china.label}
                company={company.contact.china.company}
                address={company.contact.china.address}
              />
              <dl className="mt-6 mono text-sm space-y-2 text-fg-soft border-t border-[var(--line)] pt-5">
                <DlRow term="TEL" value={company.contact.china.phone} />
                <DlRow term="MOB" value={company.contact.china.mobile} />
                <DlRow term="FAX" value={company.contact.china.fax} />
                <DlRow term="MAIL" value={company.contact.china.email} accent />
                <DlRow term="WEB" value={company.contact.china.web} />
              </dl>
            </div>

            <div className="border-t border-[var(--line)] pt-10">
              <div className="flex items-center gap-3 mono text-[10px] tracking-[0.22em] uppercase mb-4">
                <span className="text-accent">04</span>
                <span className="w-6 h-px bg-[var(--line-strong)]" />
                <span className="text-fg-mute">Lead time</span>
              </div>
              <p className="display-tight text-3xl text-fg">24-hour quote response.</p>
              <p className="mt-3 text-fg-mute leading-relaxed">
                Standard SKUs ship from stock; non-standard items quoted with
                forging schedule.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function CtaCard({
  code,
  icon,
  title,
  note,
  cta,
  href,
  external,
}: {
  code: string;
  icon: React.ReactNode;
  title: string;
  note: string;
  cta: string;
  href: string;
  external?: boolean;
}) {
  const props = external
    ? { target: "_blank" as const, rel: "noreferrer" as const }
    : {};
  return (
    <a
      href={href}
      {...props}
      className="bg-bg p-7 lg:p-8 flex items-start gap-5 hover:bg-bg-2 transition-colors duration-300 group relative"
    >
      <div className="absolute top-4 right-4 mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
        {code}
      </div>
      <div className="mt-1 shrink-0">{icon}</div>
      <div>
        <h3 className="display text-2xl mb-2">{title}</h3>
        <p className="text-sm text-fg-mute">{note}</p>
        <span className="mt-4 inline-flex items-center gap-2 mono text-[10px] tracking-[0.2em] uppercase text-fg-soft group-hover:text-accent accent-underline">
          {cta} →
        </span>
      </div>
    </a>
  );
}

function OfficeBlock({
  code,
  title,
  company,
  address,
}: {
  code: string;
  title: string;
  company: string;
  address: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mono text-[10px] tracking-[0.22em] uppercase mb-5">
        <span className="text-accent">{code}</span>
        <span className="w-6 h-px bg-[var(--line-strong)]" />
        <span className="text-fg-mute">{title}</span>
      </div>
      <p className="display text-xl mb-3">{company}</p>
      <p className="text-fg-soft flex items-start gap-3 leading-relaxed">
        <MapPin size={15} className="mt-1 text-accent shrink-0" strokeWidth={1.5} />
        {address}
      </p>
    </div>
  );
}

function DlRow({
  term,
  value,
  accent,
}: {
  term: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex gap-4 py-0.5">
      <dt className="text-fg-dim w-12">{term}</dt>
      <dd className={accent ? "text-accent" : "text-fg-soft"}>{value}</dd>
    </div>
  );
}
