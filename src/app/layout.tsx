import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });

export const metadata: Metadata = {
  title: "KV-IBIZ · Votre agent de sourcing francophone en Chine (Yiwu)",
  description:
    "Sourcing, contrôle qualité, guide-interprète et formation à l'import. KV-IBIZ vous accompagne dans vos achats à Yiwu, Guangzhou et Shenzhen. Réservez par WhatsApp.",
  robots: { index: false }, // maquette : à retirer à la mise en ligne
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${bricolage.variable}`} data-scroll-behavior="smooth">
      <body className="bg-white font-sans text-[17px] leading-relaxed text-ink antialiased">{children}</body>
    </html>
  );
}
