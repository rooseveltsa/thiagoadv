"use client";

import React, { useEffect } from "react";
import { LogoLockup } from "./Logo";
import { ButtonPrimary } from "./Buttons";

type Item = { label: string; href: string };

type Props = {
  open: boolean;
  onClose: () => void;
  nav: Item[];
};

export function MobileMenu({ open, onClose, nav }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[60] transition-opacity duration-500 lg:hidden ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="absolute inset-0 bg-ink/95 backdrop-blur-xl bg-noise"
        onClick={onClose}
      />
      <div
        className={`relative flex h-full flex-col px-7 pt-6 pb-10 transition-transform duration-700 ${
          open ? "translate-y-0" : "-translate-y-4"
        }`}
      >
        <div className="flex items-center justify-between">
          <LogoLockup height={44} />
          <button
            aria-label="Fechar menu"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center text-gold"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <span className="mt-10 gold-divider" />

        <nav className="mt-10 flex flex-col gap-7" aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="h-serif text-3xl text-snow transition-colors hover:text-gold"
              style={{ animation: open ? `fadeIn 0.6s ease-out ${0.1 + i * 0.07}s both` : undefined }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4">
          <span className="gold-divider" />
          <p className="text-xs uppercase tracking-wider3 text-muted">Brasília · DF</p>
          <p className="text-sm text-snow/90">61 98408-6065</p>
          <p className="text-sm text-snow/90">contato@tiagorodrigues.adv.br</p>
          <ButtonPrimary href="#contato" className="mt-2 self-start" ariaLabel="Fale conosco">
            Fale Conosco
          </ButtonPrimary>
        </div>
      </div>
    </div>
  );
}
