import React from "react";
import { ContactForm } from "./ContactForm";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const
};

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-ink-graphite py-28 md:py-36">
      <div className="absolute inset-0 bg-noise opacity-40" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-12">
        {/* Left — institutional */}
        <div className="lg:col-span-5">
          <span className="section-eyebrow inline-flex items-center gap-3">
            <span className="h-px w-10 bg-gold/70" />
            Contato
          </span>
          <h2 className="h-serif mt-7 text-4xl text-snow md:text-5xl">
            Fale conosco.
            <br />
            <span className="text-gold">Atendimento reservado.</span>
          </h2>
          <span className="gold-divider mt-8" />
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Estamos disponíveis para ouvir o seu caso e indicar o caminho jurídico mais consistente.
            Atendimento personalizado, com sigilo e dedicação integral.
          </p>

          <ul className="mt-10 space-y-7">
            <ContactRow
              label="WhatsApp"
              value="61 98408-6065"
              href="https://wa.me/5561984086065"
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" {...stroke}>
                  <path d="M21 11.5a8.5 8.5 0 1 1-3.7-7l3.7-1-1 3.7A8.5 8.5 0 0 1 21 11.5z" />
                  <path d="M8 9c1 3 3 5 6 6l1.5-1.5L18 14v3c-5 .8-9-3.2-10-8l1-1.5L11 7l-1 1.5L8 9z" />
                </svg>
              }
            />
            <ContactRow
              label="E-mail"
              value="contato@tiagorodrigues.adv.br"
              href="mailto:contato@tiagorodrigues.adv.br"
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" {...stroke}>
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              }
            />
            <ContactRow
              label="Endereço"
              value={"SCN Qd. 02, Bl. A · Ed. Corporate Financial Center\nSala 1503 · Brasília/DF · 70712-900"}
              href="https://maps.google.com/?q=SCN+Quadra+2+Bloco+A+Brasilia+DF"
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" {...stroke}>
                  <path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              }
            />
            <ContactRow
              label="Atendimento"
              value="Segunda a sexta · 09h às 18h"
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" {...stroke}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              }
            />
          </ul>
        </div>

        {/* Right — form */}
        <div className="relative border border-gold/20 bg-ink-panel p-8 md:p-10 lg:col-span-7">
          <CornerMark className="left-4 top-4" />
          <CornerMark className="right-4 top-4 rotate-90" />
          <CornerMark className="left-4 bottom-4 -rotate-90" />
          <CornerMark className="right-4 bottom-4 rotate-180" />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="grid h-11 w-11 flex-shrink-0 place-items-center border border-gold/40 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
        {icon}
      </span>
      <span className="block">
        <span className="block text-[0.65rem] uppercase tracking-wider3 text-gold/80">{label}</span>
        <span className="mt-1 block whitespace-pre-line text-sm text-snow">{value}</span>
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group flex items-start gap-4"
        >
          {content}
        </a>
      ) : (
        <div className="group flex items-start gap-4">{content}</div>
      )}
    </li>
  );
}

function CornerMark({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute h-5 w-5 ${className}`}>
      <span className="absolute left-0 top-0 h-px w-full bg-gold/60" />
      <span className="absolute left-0 top-0 h-full w-px bg-gold/60" />
    </div>
  );
}
