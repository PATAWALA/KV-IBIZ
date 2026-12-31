import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });

export const metadata: Metadata = {
  title: "KV-IBIZ · Votre agent de sourcing francophone en Chine (Yiwu)",
  description:
    "Sourcing, contrôle qualité, guide-interprète et formation à l'import. KV-IBIZ vous accompagne dans vos achats à Yiwu, Guangzhou et Shenzhen. Réservez par WhatsApp.",
  robots: { index: false }, // maquette : à retirer à la mise en ligne
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={onest.variable}>
      <body className="bg-jade font-sans text-cream antialiased">{children}</body>
    </html>
  );
}
