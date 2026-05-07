import React from "react";
import { SectionTitle } from "./SectionTitle";
import { ButtonSecondary } from "./Buttons";

type Area = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const
};

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 48 48" width="42" height="42" {...stroke}>
    {children}
  </svg>
);

const AREAS: Area[] = [
  {
    title: "Direito Empresarial",
    desc: "Assessoria jurídica completa para empresas, sociedades, reestruturações e soluções estratégicas.",
    icon: (
      <Icon>
        <rect x="10" y="14" width="28" height="26" />
        <path d="M16 14V8h16v6M16 22h4M28 22h4M16 28h4M28 28h4M16 34h4M28 34h4" />
      </Icon>
    )
  },
  {
    title: "Contratos",
    desc: "Elaboração, revisão e negociação de contratos com foco em segurança jurídica e prevenção de riscos.",
    icon: (
      <Icon>
        <path d="M14 6h16l6 6v30H14z" />
        <path d="M30 6v6h6M19 22h14M19 28h14M19 34h10" />
      </Icon>
    )
  },
  {
    title: "Direito Civil",
    desc: "Atuação em demandas patrimoniais, responsabilidade civil, sucessões e relações entre particulares.",
    icon: (
      <Icon>
        <path d="M24 6L8 14v8c0 12 7 19 16 22 9-3 16-10 16-22v-8L24 6z" />
        <path d="M18 22l4 4 8-8" />
      </Icon>
    )
  },
  {
    title: "Direito Trabalhista",
    desc: "Defesa de empresas e profissionais com soluções consultivas e contenciosas em relações de trabalho.",
    icon: (
      <Icon>
        <rect x="8" y="16" width="32" height="22" rx="2" />
        <path d="M18 16v-4h12v4M14 26h20" />
      </Icon>
    )
  },
  {
    title: "Direito de Família",
    desc: "Aconselhamento estratégico em divórcios, partilhas, guarda, alimentos e planejamento sucessório.",
    icon: (
      <Icon>
        <circle cx="18" cy="18" r="5" />
        <circle cx="32" cy="18" r="5" />
        <path d="M8 38c0-6 4.5-10 10-10s10 4 10 10M22 38c0-6 4.5-10 10-10s10 4 10 10" />
      </Icon>
    )
  },
  {
    title: "Consultivo Jurídico",
    desc: "Orientação jurídica contínua para empresas e empresários em decisões importantes do dia a dia.",
    icon: (
      <Icon>
        <circle cx="24" cy="24" r="16" />
        <path d="M24 14v10l7 4" />
      </Icon>
    )
  },
  {
    title: "Societário e M&A",
    desc: "Planejamento societário, acordos de sócios, fusões, aquisições e operações corporativas.",
    icon: (
      <Icon>
        <path d="M14 30c-3 0-6 2-6 6h12c0-4-3-6-6-6z" />
        <path d="M34 30c-3 0-6 2-6 6h12c0-4-3-6-6-6z" />
        <circle cx="14" cy="22" r="4" />
        <circle cx="34" cy="22" r="4" />
        <path d="M18 26l12 0" />
      </Icon>
    )
  },
  {
    title: "Defesa e Contencioso",
    desc: "Atuação estratégica em ações judiciais com foco em resultados efetivos e defesa dos interesses do cliente.",
    icon: (
      <Icon>
        <path d="M24 6v36M14 14h20M10 24l4-10 4 10c0 2.5-1.8 4-4 4s-4-1.5-4-4zM30 24l4-10 4 10c0 2.5-1.8 4-4 4s-4-1.5-4-4z" />
      </Icon>
    )
  }
];

export function Areas() {
  return (
    <section id="areas" className="relative overflow-hidden bg-ink py-28 md:py-36">
      <div className="absolute inset-0 bg-noise opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-radial-gold opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          eyebrow="Áreas de Atuação"
          titleTop="Soluções jurídicas para"
          titleBottom="desafios complexos"
          description="Atuação multidisciplinar com a profundidade técnica e a visão estratégica que decisões importantes exigem."
        />

        <div className="mt-20 grid grid-cols-1 gap-px bg-gold/10 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area, i) => (
            <article
              key={area.title}
              className="reveal group relative flex flex-col bg-ink p-8 transition-all duration-500 hover:bg-ink-graphite"
              style={{ transitionDelay: `${(i % 4) * 60}ms` }}
            >
              <span className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-gold/40" />
              <div className="relative">
                <div className="text-gold transition-transform duration-500 group-hover:-translate-y-1">
                  {area.icon}
                </div>
                <h3 className="h-serif mt-7 text-xl text-snow">{area.title}</h3>
                <span className="mt-4 block h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-16" />
                <p className="mt-5 text-sm leading-relaxed text-muted">{area.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <ButtonSecondary href="#contato" ariaLabel="Conversar sobre sua demanda">
            Conversar sobre sua demanda
          </ButtonSecondary>
        </div>
      </div>
    </section>
  );
}
