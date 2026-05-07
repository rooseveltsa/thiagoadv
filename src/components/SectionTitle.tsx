import React from "react";

type Props = {
  eyebrow?: string;
  titleTop: string;
  titleBottom?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({
  eyebrow,
  titleTop,
  titleBottom,
  description,
  align = "center",
  className = ""
}: Props) {
  const alignCls = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex flex-col ${alignCls} max-w-3xl ${className}`}>
      {eyebrow && (
        <span className="section-eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-gold/60" />
          {eyebrow}
          <span className="h-px w-8 bg-gold/60" />
        </span>
      )}
      <h2 className="h-serif mt-6 text-3xl text-snow sm:text-4xl md:text-[2.6rem]">
        {titleTop}
        {titleBottom && (
          <>
            <br />
            <span className="text-gold/95">{titleBottom}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{description}</p>
      )}
      <span className={`gold-divider mt-8 ${align === "center" ? "" : "self-start"}`} />
    </div>
  );
}
