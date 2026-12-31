"use client";

import { useEffect, useState } from "react";
import { contact, serviceNames, type ServiceName } from "@/lib/content";
import { PREFILL_EVENT } from "./reserve-link";
import { button } from "./ui";

const field =
  "w-full border-b-2 border-ink/25 bg-transparent py-2.5 text-base text-ink focus:border-cobalt focus:outline-none";
const label = "flex min-w-0 flex-col gap-1 text-sm font-semibold";

export function BookingForm() {
  const [service, setService] = useState<string>(serviceNames[0]);
  const [url, setUrl] = useState("");

  useEffect(() => {
    const prefill = (event: Event) => setService((event as CustomEvent<ServiceName>).detail);
    window.addEventListener(PREFILL_EVENT, prefill);
    return () => window.removeEventListener(PREFILL_EVENT, prefill);
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = [
      "Bonjour KV-IBIZ, je souhaite réserver un accompagnement.",
      `Nom : ${data.get("nom")}`,
      `Pays : ${data.get("pays")}`,
      `Service : ${service}`,
      `Besoin : ${data.get("besoin")}`,
    ].join("\n");
    const next = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
    setUrl(next);
    window.open(next, "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} className="grid gap-6 border-2 border-ink bg-white p-6 text-ink sm:grid-cols-2 sm:p-9">
      <label className={label}>
        Votre nom
        <input name="nom" required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        Votre pays
        <input name="pays" required autoComplete="country-name" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Service
        <select value={service} onChange={(e) => setService(e.target.value)} className={field}>
          {serviceNames.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Votre besoin
        <textarea name="besoin" rows={2} required placeholder="Ex. : 500 sacs à dos avec mon logo" className={field} />
      </label>
      <button type="submit" className={`${button} sm:col-span-2`}>Envoyer sur WhatsApp</button>
      {url && (
        <p role="status" className="text-sm sm:col-span-2">
          WhatsApp ne s&apos;est pas ouvert ? <a href={url} target="_blank" rel="noopener" className="underline">Cliquez ici</a>.
        </p>
      )}
    </form>
  );
}
