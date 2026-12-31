import Image from "next/image";
import logo from "@/assets/logo.png";
import { contact } from "@/lib/content";
import { wrap } from "./ui";

export function Header() {
  return (
    <header>
      <div className={`${wrap} flex h-20 items-center justify-between gap-3`}>
        <a href="#" className="flex items-center gap-2.5 font-display text-2xl font-black uppercase">
          <Image src={logo} alt="" width={40} height={39} />
          <span className="max-[380px]:sr-only">KV-IBIZ</span>
        </a>
        <div className="flex items-center gap-4 text-sm font-semibold sm:gap-7">
          <a href={contact.shop} target="_blank" rel="noopener" className="underline underline-offset-4">Notre boutique ↗</a>
          <a href="#reserver" className="bg-ink px-4 py-2.5 text-paper hover:bg-cobalt">Réserver</a>
        </div>
      </div>
    </header>
  );
}
