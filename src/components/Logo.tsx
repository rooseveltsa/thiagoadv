import React from "react";
import Image from "next/image";

import lockupGold from "../../public/logo/lockup-gold.png";
import monogramGold from "../../public/logo/monogram-gold.png";
import monogramWhite from "../../public/logo/monogram-white.png";

type Props = {
  className?: string;
  size?: number;
  variant?: "gold" | "white";
  priority?: boolean;
};

/**
 * Monograma TR (oficial). Imagem PNG transparente vinda da identidade visual.
 */
export function LogoMonogram({
  className = "",
  size = 44,
  variant = "gold",
  priority = false
}: Props) {
  const src = variant === "white" ? monogramWhite : monogramGold;
  const ratio = src.width / src.height;
  return (
    <Image
      src={src}
      alt="Tiago Rodrigues — Monograma TR"
      width={Math.round(size * ratio)}
      height={size}
      priority={priority}
      className={`select-none object-contain ${className}`}
      sizes={`${Math.round(size * ratio)}px`}
    />
  );
}

type LockupProps = {
  className?: string;
  height?: number;
  priority?: boolean;
};

/**
 * Lockup completo: monograma TR + "TIAGO RODRIGUES / ADVOGADOS & ASSOCIADOS".
 * Usa o arquivo oficial da identidade visual com fundo transparente.
 */
export function LogoLockup({ className = "", height = 44, priority = false }: LockupProps) {
  const ratio = lockupGold.width / lockupGold.height;
  return (
    <Image
      src={lockupGold}
      alt="Tiago Rodrigues Advogados & Associados"
      width={Math.round(height * ratio)}
      height={height}
      priority={priority}
      className={`select-none object-contain ${className}`}
      sizes={`${Math.round(height * ratio)}px`}
    />
  );
}
