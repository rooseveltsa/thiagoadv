"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LogoLockup } from "./Logo";
import { ButtonPrimary } from "./Buttons";
import { MobileMenu } from "./MobileMenu";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Escritório", href: "#escritorio" },
  { label: "Áreas de Atuação", href: "#areas" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" }
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-gold/15"
          : "bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="#home" aria-label="Tiago Rodrigues — Home" className="block">
          <LogoLockup height={48} priority />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[0.72rem] font-medium uppercase tracking-wider3 text-snow/85 transition-colors hover:text-gold"
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonPrimary href="#contato" ariaLabel="Fale conosco">
            Fale Conosco
          </ButtonPrimary>
        </div>

        <button
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="relative h-10 w-10 lg:hidden"
        >
          <span className="absolute left-1/2 top-1/2 block h-px w-7 -translate-x-1/2 -translate-y-2 bg-gold" />
          <span className="absolute left-1/2 top-1/2 block h-px w-5 -translate-x-1/2 translate-y-1 bg-snow" />
        </button>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} nav={NAV} />
    </header>
  );
}
