"use client";

import { useEffect, useState } from "react";
import { budgets, contact, places, serviceNames } from "@/lib/content";
import { PREFILL_EVENT, type Prefill } from "./reserve-link";
import { button } from "./ui";

const field =
  "w-full border-0 border-b-2 border-ink/30 bg-transparent py-2 font-sans text-base font-normal normal-case tracking-normal text-ink focus:border-cobalt focus:outline-none focus:bg-cobalt/5";
const label = "flex min-w-0 flex-col gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider";

export function BookingForm() {
  const [service, setService] = useState<string>(serviceNames[0]);
  const [place, setPlace] = useState<string>(places[0]);
  const [url, setUrl] = useState("");

  useEffect(() => {
    const prefill = (event: Event) => {
      const { detail } = event as CustomEvent<Prefill>;
      setService(detail.service);
      if (detail.place) setPlace(detail.place);
    };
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
      `En Chine : ${place}`,
      `Budget : ${data.get("budget")}`,
      `Besoin : ${data.get("besoin")}`,
    ].join("\n");
    const next = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
    setUrl(next);
    window.open(next, "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} className="grid gap-x-6 gap-y-5 p-5 text-ink sm:grid-cols-2 sm:p-8">
      <label className={label}>
        Votre nom
        <input name="nom" required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        Votre pays
        <input name="pays" required autoComplete="country-name" className={field} />
      </label>
      <label className={label}>
        Service souhaité
        <select value={service} onChange={(e) => setService(e.target.value)} className={field}>
          {serviceNames.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className={label}>
        Êtes-vous en Chine ?
        <select value={place} onChange={(e) => setPlace(e.target.value)} className={field}>
          {places.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Budget d&apos;achat prévu
        <select name="budget" className={field}>
          {budgets.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Produit ou besoin
        <textarea name="besoin" rows={3} required placeholder="Ex. : 500 sacs à dos avec mon logo" className={field} />
      </label>
      <button type="submit" className={`${button} sm:col-span-2`}>Envoyer sur WhatsApp</button>
      <p role="status" className="text-sm text-ink/70 sm:col-span-2">
        {url ? (
          <>WhatsApp ne s&apos;est pas ouvert ? <a href={url} target="_blank" rel="noopener" className="underline">Cliquez ici</a>.</>
        ) : (
          "Ce formulaire n'enregistre rien : vos réponses sont transmises à WhatsApp."
        )}
      </p>
    </form>
  );
}
