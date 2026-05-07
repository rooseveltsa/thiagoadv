import React from "react";
import { SectionTitle } from "./SectionTitle";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const
};

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 48 48" width="36" height="36" {...stroke}>
    {children}
  </svg>
);

const ITEMS = [
  {
    title: "Atendimento personalizado",
    desc: "Cada cliente recebe escuta atenta, dedicação integral e estratégia desenhada para o seu cenário.",
    icon: (
      <Icon>
        <circle cx="24" cy="18" r="7" />
        <path d="M10 40c2-8 8-12 14-12s12 4 14 12" />
      </Icon>
    )
  },
  {
    title: "Estratégia jurídica sob medida",
    desc: "Soluções construídas a partir de análise técnica profunda e visão de negócio.",
    icon: (
      <Icon>
        <path d="M8 40h32M14 40V20l10-8 10 8v20M19 40V28h10v12" />
      </Icon>
    )
  },
  {
    title: "Comunicação clara",
    desc: "Linguagem objetiva, transparência e previsibilidade em cada etapa do trabalho.",
    icon: (
      <Icon>
        <path d="M8 12h32v22H22l-8 8v-8H8z" />
      </Icon>
    )
  },
  {
    title: "Foco em resultado",
    desc: "Atuação orientada a entregar segurança jurídica e resultados concretos.",
    icon: (
      <Icon>
        <circle cx="24" cy="24" r="16" />
        <circle cx="24" cy="24" r="9" />
        <circle cx="24" cy="24" r="2.5" />
      </Icon>
    )
  }
];

export function Differentials() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-ink py-28 md:py-36">
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[600px] w-[600px] -translate-x-1/2 bg-radial-gold opacity-40" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          eyebrow="Diferenciais"
          titleTop="Princípios que orientam"
          titleBottom="cada atuação"
          description="A combinação entre técnica, ética e estratégia define a forma como conduzimos cada caso."
        />

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className="reveal group relative flex flex-col border border-gold/15 bg-ink-panel p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/55 hover:shadow-gold"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="text-gold">{item.icon}</div>
              <span className="mt-6 h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-16" />
              <h3 className="h-serif mt-4 text-lg text-snow">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.desc}</p>
              <span className="absolute right-5 top-5 text-[0.65rem] tracking-wider3 text-gold/40">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
