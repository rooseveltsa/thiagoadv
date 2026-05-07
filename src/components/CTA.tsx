import React from "react";
import { ButtonPrimary } from "./Buttons";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden
          className="h-full w-full object-cover opacity-25"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-50" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 text-center md:px-10">
        <span className="section-eyebrow inline-flex items-center gap-3">
          <span className="h-px w-10 bg-gold/70" />
          Convite Institucional
          <span className="h-px w-10 bg-gold/70" />
        </span>

        <h2 className="h-serif mt-8 text-4xl text-snow md:text-6xl">
          Segurança jurídica para
          <br />
          <span className="text-gold">decisões importantes.</span>
        </h2>

        <span className="gold-divider mt-10" />

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted">
          Marque uma conversa reservada com nossa equipe. Avaliaremos o seu cenário e indicaremos
          o caminho jurídico mais consistente.
        </p>

        <div className="mt-12">
          <ButtonPrimary
            href="https://wa.me/5561984086065"
            external
            ariaLabel="Agendar atendimento via WhatsApp"
          >
            Agendar atendimento
          </ButtonPrimary>
        </div>
      </div>
    </section>
  );
}
