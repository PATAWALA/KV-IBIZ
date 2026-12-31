import Image from "next/image";
import controle from "@/assets/controle.jpg";
import logo from "@/assets/logo.png";
import { Assistant } from "@/components/assistant";
import { InfoPanel } from "@/components/info-panel";
import { contact } from "@/lib/content";

export default function Home() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="sticky top-0 hidden h-dvh lg:block">
        <Image src={controle} alt="Vérification d'une marchandise, fiche en main" fill preload sizes="42vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-jade via-jade/30 to-transparent" />
        <p className="absolute inset-x-10 bottom-10 text-4xl leading-tight font-extrabold tracking-tight">
          Nous achetons et vérifions<br />vos produits en Chine, pour vous.
        </p>
      </aside>

      <div className="flex min-h-dvh flex-col px-5 sm:px-10 xl:px-20">
        <header className="flex h-16 items-center justify-between gap-3">
          <p className="flex items-center gap-2.5 text-lg font-extrabold">
            <Image src={logo} alt="" width={36} height={35} className="rounded-md" />
            <span className="max-[420px]:sr-only">KV-IBIZ</span>
          </p>
          <div className="flex items-center gap-2 text-sm font-medium">
            <InfoPanel />
            <a href={contact.shop} target="_blank" rel="noopener" className="rounded-full bg-cream px-4 py-2 text-jade hover:bg-coral">Boutique ↗</a>
          </div>
        </header>

        <main className="flex flex-1 flex-col pb-4">
          <Assistant />
        </main>
      </div>
    </div>
  );
}
