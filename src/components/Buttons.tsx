import React from "react";
import Link from "next/link";

type CommonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
  external?: boolean;
};

const Arrow = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
    aria-hidden
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const baseShared =
  "group inline-flex items-center justify-center px-7 py-3.5 text-[0.72rem] font-medium tracking-wider3 uppercase transition-all duration-300";

export function ButtonPrimary({
  children,
  href,
  onClick,
  className = "",
  type = "button",
  ariaLabel,
  external
}: CommonProps) {
  const cls = `${baseShared} border border-gold/70 text-gold hover:text-ink hover:bg-gold hover:border-gold ${className}`;
  if (href) {
    return external ? (
      <a href={href} aria-label={ariaLabel} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <Arrow />
      </a>
    ) : (
      <Link href={href} aria-label={ariaLabel} className={cls}>
        {children}
        <Arrow />
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={cls}>
      {children}
      <Arrow />
    </button>
  );
}

export function ButtonSecondary({
  children,
  href,
  onClick,
  className = "",
  type = "button",
  ariaLabel,
  external
}: CommonProps) {
  const cls = `${baseShared} border border-snow/30 text-snow hover:border-gold hover:text-gold ${className}`;
  if (href) {
    return external ? (
      <a href={href} aria-label={ariaLabel} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <Arrow />
      </a>
    ) : (
      <Link href={href} aria-label={ariaLabel} className={cls}>
        {children}
        <Arrow />
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={cls}>
      {children}
      <Arrow />
    </button>
  );
}
