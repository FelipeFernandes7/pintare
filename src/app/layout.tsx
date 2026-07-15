import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pintare Acabamentos | Pintura residencial e comercial de alto padrão",
  description:
    "A Pintare Acabamentos transforma ambientes com pintura residencial e comercial de alto padrão, acabamento impecável e atendimento personalizado. Solicite seu orçamento.",
  keywords: [
    "pintura residencial",
    "pintura comercial",
    "acabamentos",
    "pintor profissional",
    "texturas",
  ],
  openGraph: {
    title: "Pintare Acabamentos",
    description:
      "Pintura residencial e comercial de alto padrão. Acabamento impecável, do primeiro traço ao último detalhe.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
