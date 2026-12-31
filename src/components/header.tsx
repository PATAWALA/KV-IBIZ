import Image from "next/image";
import logo from "@/assets/logo.png";
import { button, wrap } from "./ui";

const links = [["#services", "Services"], ["#methode", "Méthode"], ["#tarifs", "Tarifs"], ["#faq", "Questions"]];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className={`${wrap} flex h-[70px] items-center justify-between gap-5`}>
        <a href="#" className="flex items-center gap-2.5 font-display text-lg leading-tight font-extrabold">
          <Image src={logo} alt="" width={44} height={42} className="rounded-lg" />
          <span>
            KV-IBIZ
            <small className="block font-sans text-xs font-medium text-muted">Sourcing Chine</small>
          </span>
        </a>
        <nav className="hidden gap-7 text-[.95rem] font-medium md:flex">
          {links.map(([href, text]) => <a key={href} href={href} className="hover:text-brand">{text}</a>)}
        </nav>
        <a href="#reserver" className={`${button} !px-5 !py-2 !text-sm`}>Réserver</a>
      </div>
    </header>
  );
}
