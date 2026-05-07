import React from "react";
import Link from "next/link";
import { LogoLockup } from "./Logo";

const NAV_LEFT = [
  { label: "Home", href: "#home" },
  { label: "Escritório", href: "#escritorio" },
  { label: "Áreas de Atuação", href: "#areas" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" }
];

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-20 pb-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gold-line opacity-60" />
      <div className="absolute inset-0 bg-noise opacity-30" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <LogoLockup height={56} />
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-muted">
              Estratégia jurídica com excelência e compromisso para proteger o que é mais
              importante: o seu negócio e o seu patrimônio.
            </p>
            <div className="mt-7 flex gap-3">
              <Social
                href="https://wa.me/5561984086065"
                label="WhatsApp"
                icon={
                  <svg viewBox="0 0 24 24" width="16" height="16" {...stroke}>
                    <path d="M21 11.5a8.5 8.5 0 1 1-3.7-7l3.7-1-1 3.7A8.5 8.5 0 0 1 21 11.5z" />
                    <path d="M8 9c1 3 3 5 6 6l1.5-1.5L18 14v3c-5 .8-9-3.2-10-8l1-1.5L11 7l-1 1.5L8 9z" />
                  </svg>
                }
              />
              <Social
                href="https://instagram.com"
                label="Instagram"
                icon={
                  <svg viewBox="0 0 24 24" width="16" height="16" {...stroke}>
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                  </svg>
                }
              />
              <Social
                href="https://linkedin.com"
                label="LinkedIn"
                icon={
                  <svg viewBox="0 0 24 24" width="16" height="16" {...stroke}>
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M8 10v8M8 7v.01M12 18v-5a3 3 0 0 1 6 0v5" />
                  </svg>
                }
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[0.65rem] uppercase tracking-wider3 text-gold">Navegação</h4>
            <ul className="mt-6 space-y-3">
              {NAV_LEFT.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-snow/85 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[0.65rem] uppercase tracking-wider3 text-gold">Contato</h4>
            <ul className="mt-6 space-y-3 text-sm text-snow/85">
              <li>
                <a href="https://wa.me/5561984086065" className="hover:text-gold">
                  61 98408-6065
                </a>
              </li>
              <li>
                <a href="mailto:contato@tiagorodrigues.adv.br" className="hover:text-gold">
                  contato@tiagorodrigues.adv.br
                </a>
              </li>
              <li className="text-muted">
                SCN Qd. 02, Bl. A · Sala 1503
                <br />
                Brasília/DF · 70712-900
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-gold/15 pt-6 md:flex-row md:items-center">
          <p className="text-xs text-muted">
            © 2026 Tiago Rodrigues Advogados &amp; Associados. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <a href="#" className="hover:text-gold">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-gold">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({
  href,
  label,
  icon
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center border border-gold/30 text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink"
    >
      {icon}
    </a>
  );
}
