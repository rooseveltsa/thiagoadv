"use client";

import React from "react";
import { ButtonPrimary, ButtonSecondary } from "./Buttons";
import { LogoMonogram } from "./Logo";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      {/* Background image of classical columns */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden
          className="h-full w-full object-cover object-center opacity-55"
        />
      </div>

      {/* Multi-layer overlay for premium dark mood */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-40" />

      {/* Faint giant monogram far right */}
      <LogoMonogram
        size={620}
        className="pointer-events-none absolute -right-32 top-1/2 -z-10 hidden -translate-y-1/2 opacity-[0.05] md:block"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-8 animate-slide-up">
          <span className="section-eyebrow inline-flex items-center gap-3">
            <span className="h-px w-10 bg-gold/70" />
            Tiago Rodrigues Advogados &amp; Associados
          </span>

          <h1 className="h-serif mt-8 text-[2.5rem] leading-[1.05] text-snow sm:text-6xl md:text-[5rem]">
            Estratégia jurídica.
            <br />
            <span className="text-gold">Resultados reais.</span>
          </h1>

          <span className="gold-divider mt-10" />

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Atuação jurídica inteligente, segura e personalizada para proteger seus interesses e
            orientar decisões importantes em cenários empresariais e patrimoniais complexos.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <ButtonPrimary
              href="https://wa.me/5561984086065"
              external
              ariaLabel="Falar com um advogado pelo WhatsApp"
            >
              Fale com um advogado
            </ButtonPrimary>
            <ButtonSecondary href="#escritorio" ariaLabel="Conheça o escritório">
              Conheça o escritório
            </ButtonSecondary>
          </div>
        </div>

        {/* Vertical credentials column */}
        <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-end animate-fade-in-slow">
          <div className="relative w-full max-w-xs border-l border-gold/30 pl-8">
            <span className="absolute -left-[5px] top-2 h-2 w-2 rotate-45 bg-gold" />
            <p className="text-[0.65rem] uppercase tracking-wider3 text-gold/80">
              Brasília — Distrito Federal
            </p>
            <h3 className="h-serif mt-4 text-2xl text-snow">
              Advocacia empresarial, consultiva e estratégica.
            </h3>
            <ul className="mt-8 space-y-5 text-xs uppercase tracking-wider2 text-muted">
              <li className="flex items-center gap-3">
                <span className="h-px w-6 bg-gold/60" />
                +10 anos de experiência
              </li>
              <li className="flex items-center gap-3">
                <span className="h-px w-6 bg-gold/60" />
                Atuação em todo o Brasil
              </li>
              <li className="flex items-center gap-3">
                <span className="h-px w-6 bg-gold/60" />
                Atendimento personalizado
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom thin gold rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-line opacity-60" />
    </section>
  );
}
