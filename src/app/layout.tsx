import type { Metadata } from "next";
import { Big_Shoulders, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const shoulders = Big_Shoulders({ subsets: ["latin"], variable: "--font-shoulders" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-plex-mono" });

export const metadata: Metadata = {
  title: "KV-IBIZ · Votre agent de sourcing francophone en Chine (Yiwu)",
  description:
    "Sourcing, contrôle qualité, guide-interprète et formation à l'import. KV-IBIZ vous accompagne dans vos achats à Yiwu, Guangzhou et Shenzhen. Réservez par WhatsApp.",
  robots: { index: false }, // maquette : à retirer à la mise en ligne
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${shoulders.variable} ${plex.variable} ${plexMono.variable}`} data-scroll-behavior="smooth">
      <body className="bg-paper font-sans text-[17px] leading-relaxed text-ink antialiased">{children}</body>
    </html>
  );
}
