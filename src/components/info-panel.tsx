"use client";

import Image from "next/image";
import { useRef } from "react";
import yiwu from "@/assets/yiwu.jpg";
import { contact, faq, stops } from "@/lib/content";

export function InfoPanel() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="cursor-pointer rounded-full border border-cream/30 px-4 py-2 hover:border-cream">
        Infos & tarifs
      </button>
      <dialog
        ref={dialog}
        aria-label="Infos et tarifs"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-lg overflow-y-auto bg-cream text-base font-normal text-jade"
      >
        <div className="p-6 sm:p-10">
          <form method="dialog" className="mb-6 flex justify-end">
            <button className="cursor-pointer rounded-full bg-jade px-4 py-2 text-sm font-medium text-cream">Fermer ✕</button>
          </form>

          <h2 className="mb-5 text-2xl font-extrabold">Comment ça marche</h2>
          <ol className="space-y-4 border-l-2 border-coral pl-5">
            {stops.map((stop) => (
              <li key={stop.title}>
                <b className="block">{stop.title}</b>
                {stop.text}
              </li>
            ))}
          </ol>

          <Image src={yiwu} alt="Le quartier des marchés de Yiwu" sizes="440px" className="mt-8 h-40 w-full rounded-2xl object-cover" />
          <p className="mt-3 text-sm">
            {contact.address} · <a href={contact.tiktok} target="_blank" rel="noopener" className="font-semibold underline">Nous voir sur TikTok</a>
          </p>

          <h2 className="mt-10 mb-3 text-2xl font-extrabold">Questions et tarifs</h2>
          {faq.map(([question, answer]) => (
            <details key={question} className="border-b border-jade/20 py-4">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="pt-2">{answer}</p>
            </details>
          ))}

          <a href={contact.subscription} target="_blank" rel="noopener" className="mt-6 inline-block font-semibold underline">M&apos;abonner en ligne (83,20 $) ↗</a>
          <p className="mt-8 text-sm">
            <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>
          </p>
          <p className="mt-2 text-xs opacity-70">Maquette proposée pour validation. Photo d&apos;accueil d&apos;illustration (Unsplash).</p>
        </div>
      </dialog>
    </>
  );
}
