import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap"
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap"
});

const SITE_URL = "https://tiagorodrigues.adv.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tiago Rodrigues Advogados & Associados | Escritório de Advocacia em Brasília",
  description:
    "Escritório de advocacia com atuação estratégica, atendimento personalizado e soluções jurídicas para pessoas e empresas.",
  keywords: [
    "advogado em Brasília",
    "escritório de advocacia",
    "direito empresarial",
    "contratos",
    "direito civil",
    "advocacia estratégica"
  ],
  authors: [{ name: "Tiago Rodrigues Advogados & Associados" }],
  openGraph: {
    title: "Tiago Rodrigues Advogados & Associados",
    description:
      "Estratégia jurídica. Resultados reais. Advocacia empresarial e consultiva em Brasília/DF.",
    url: SITE_URL,
    siteName: "Tiago Rodrigues Advogados & Associados",
    locale: "pt_BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiago Rodrigues Advogados & Associados",
    description: "Estratégia jurídica. Resultados reais."
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable} ${cinzel.variable}`}>
      <body className="font-sans bg-ink text-snow antialiased">{children}</body>
    </html>
  );
}
