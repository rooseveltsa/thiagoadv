import React from "react";
import { ButtonSecondary } from "./Buttons";
import { LogoMonogram } from "./Logo";

export function About() {
  return (
    <section id="escritorio" className="relative overflow-hidden bg-ink-graphite py-28 md:py-36">
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gold/15 lg:block" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:gap-24">
        <div className="reveal">
          <span className="section-eyebrow inline-flex items-center gap-3">
            <span className="h-px w-10 bg-gold/70" />
            O Escritório
          </span>

          <h2 className="h-serif mt-7 text-4xl text-snow md:text-5xl">
            Excelência jurídica.
            <br />
            <span className="text-gold">Relacionamento de confiança.</span>
          </h2>

          <span className="gold-divider mt-8" />

          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
            <p>
              Tiago Rodrigues Advogados &amp; Associados é um escritório comprometido com soluções
              jurídicas eficientes, personalizadas e alinhadas aos interesses de seus clientes.
            </p>
            <p>
              Atuamos com estratégia, ética e precisão para transformar desafios legais em decisões
              seguras — gerando valor sustentável para pessoas e empresas.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-gold/15 pt-8">
            <Stat value="+10" label="Anos de experiência" />
            <Stat value="100%" label="Atendimento personalizado" />
            <Stat value="DF" label="Sede em Brasília" />
            <Stat value="BR" label="Atuação nacional" />
          </div>

          <div className="mt-12">
            <ButtonSecondary href="#contato" ariaLabel="Conheça nossa história">
              Conheça nossa história
            </ButtonSecondary>
          </div>
        </div>

        {/* Visual block — large gold monogram on dark marble */}
        <div className="reveal relative aspect-[4/5] w-full overflow-hidden border border-gold/25 lg:aspect-auto lg:h-[640px]">
          <div className="absolute inset-0 bg-marble-dark" />
          <div className="absolute inset-0 bg-radial-gold opacity-80" />
          <div className="absolute inset-0 bg-noise opacity-40" />

          {/* corner serif marks */}
          <CornerMark className="left-5 top-5" />
          <CornerMark className="right-5 top-5 rotate-90" />
          <CornerMark className="left-5 bottom-5 -rotate-90" />
          <CornerMark className="right-5 bottom-5 rotate-180" />

          <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
            <LogoMonogram size={220} className="opacity-95" />
            <span className="mt-10 h-display text-2xl tracking-wider2 text-snow">
              TIAGO RODRIGUES
            </span>
            <span className="mt-3 flex items-center gap-3 text-[0.65rem] tracking-wider3 text-gold/85">
              <span className="h-px w-6 bg-gold/60" />
              ADVOGADOS &amp; ASSOCIADOS
              <span className="h-px w-6 bg-gold/60" />
            </span>
            <p className="mt-10 max-w-xs text-sm italic leading-relaxed text-muted">
              “Direito com inteligência. Segurança para decisões importantes.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="h-serif text-3xl text-gold">{value}</p>
      <p className="mt-2 text-[0.7rem] uppercase tracking-wider2 text-muted">{label}</p>
    </div>
  );
}

function CornerMark({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute h-6 w-6 ${className}`}>
      <span className="absolute left-0 top-0 h-px w-full bg-gold/70" />
      <span className="absolute left-0 top-0 h-full w-px bg-gold/70" />
    </div>
  );
}
