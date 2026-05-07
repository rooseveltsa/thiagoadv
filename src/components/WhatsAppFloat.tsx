import React from "react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5561984086065?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20advogado."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.55)] ring-2 ring-white/15 transition-all duration-300 hover:scale-105 hover:shadow-[0_14px_38px_-5px_rgba(37,211,102,0.75)]"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <svg
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="currentColor"
        aria-hidden
      >
        <path d="M16.001 3.2C8.93 3.2 3.2 8.93 3.2 16c0 2.27.6 4.48 1.74 6.43L3.2 28.8l6.55-1.71a12.79 12.79 0 0 0 6.25 1.6h.01c7.07 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.71 12.71 0 0 0 16 3.2zm0 23.32h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.89 1.02 1.04-3.79-.25-.4A10.62 10.62 0 0 1 5.4 16c0-5.85 4.76-10.6 10.6-10.6 2.83 0 5.49 1.1 7.49 3.11a10.55 10.55 0 0 1 3.11 7.49c0 5.85-4.76 10.6-10.6 10.6zm5.81-7.94c-.32-.16-1.88-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.81 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54-.18-.01-.4-.01-.61-.01-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.62 0 1.55 1.13 3.04 1.29 3.25.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.75.27-1.39.18-1.51-.08-.13-.29-.21-.61-.37z" />
      </svg>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded bg-white px-3 py-1.5 text-[0.7rem] font-medium text-[#0B0B0B] opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100 md:block">
        Fale conosco
      </span>
    </a>
  );
}
