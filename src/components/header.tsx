import Image from "next/image";
import logo from "@/assets/logo.png";
import { wrap } from "./ui";

const links = [["#trajet", "Le trajet"], ["#services", "Services"], ["#tarifs", "Abonnement"], ["#faq", "Questions"]];

export function Header() {
  return (
    <header className="border-b-2 border-ink">
      <div className={`${wrap} flex h-[68px] items-center justify-between gap-4`}>
        <a href="#" className="flex items-center gap-2.5 font-display text-2xl font-black uppercase">
          <Image src={logo} alt="" width={40} height={39} />
          KV-IBIZ
        </a>
        <nav className="hidden gap-8 font-mono text-xs font-semibold uppercase tracking-wider md:flex">
          {links.map(([href, text]) => <a key={href} href={href} className="underline-offset-4 hover:underline">{text}</a>)}
        </nav>
        <a href="#reserver" className="bg-ink px-4 py-2.5 font-mono text-xs font-semibold uppercase text-paper hover:bg-cobalt">Réserver</a>
      </div>
    </header>
  );
}
