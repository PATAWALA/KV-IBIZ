"use client";

import { useEffect, useRef, useState } from "react";
import { contact, places, services } from "@/lib/content";

const TOTAL = 4;
const choice =
  "group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl bg-jade-soft px-5 py-3 text-left transition hover:bg-cream hover:text-jade";
const field =
  "w-full rounded-2xl border-2 border-transparent bg-jade-soft px-5 py-4 text-lg placeholder:text-cream/50 focus:border-coral focus:outline-none";
const primary =
  "inline-block cursor-pointer rounded-full bg-coral px-8 py-4 text-center text-lg font-bold text-jade transition hover:brightness-110";

export function Assistant() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ service: "", place: "", need: "", name: "", country: "" });
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) title.current?.focus();
  }, [step]);

  const set = (patch: Partial<typeof answers>) => setAnswers((a) => ({ ...a, ...patch }));
  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };
  const next = (event: React.FormEvent) => {
    event.preventDefault();
    go(step + 1);
  };

  const message = [
    `Bonjour KV-IBIZ, je m'appelle ${answers.name.trim()} (${answers.country.trim()}).`,
    `Service : ${answers.service}`,
    `Situation : ${answers.place}`,
    `Mon besoin : ${answers.need.trim()}`,
  ].join("\n");

  const titles = [
    "Que peut-on faire pour vous en Chine ?",
    "Où êtes-vous en ce moment ?",
    "Racontez-nous votre projet.",
    "Qui êtes-vous ?",
    "Votre message est prêt.",
  ];

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col">
      {/* La demande avance vers Yiwu à chaque réponse */}
      <div role="progressbar" aria-label="Progression" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={step} className="mt-2">
        <div className="relative h-1 rounded-full bg-cream/15">
          <div className="h-full rounded-full bg-coral transition-all duration-500" style={{ width: `${(step / TOTAL) * 100}%` }} />
          <span className="absolute top-1/2 size-4 -translate-1/2 rounded-full border-4 border-jade bg-coral transition-all duration-500" style={{ left: `${(step / TOTAL) * 100}%` }} />
        </div>
        <div className="mt-3 flex justify-between text-xs font-medium text-cream/60">
          <span>Votre idée</span>
          <span>Notre équipe à Yiwu</span>
        </div>
      </div>

      <div key={step} className="my-auto animate-enter py-6">
        {step === 0 && <p className="mb-3 font-semibold text-coral">KV-IBIZ, votre agent francophone à Yiwu</p>}
        <h1 ref={title} tabIndex={-1} className="mb-6 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-tight text-balance">
          {titles[step]}
        </h1>

        {step === 0 && (
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.service}>
                <button type="button" className={choice} onClick={() => { set({ service: s.service }); go(1); }}>
                  <span>
                    <b className="block text-lg">{s.service}</b>
                    <span className="text-sm opacity-70">{s.text}</span>
                  </span>
                  <span aria-hidden className="text-2xl text-coral">→</span>
                </button>
              </li>
            ))}
            <li>
              <button type="button" className="cursor-pointer px-5 py-2 underline underline-offset-4" onClick={() => { set({ service: "Je ne sais pas encore" }); go(1); }}>
                Je ne sais pas encore
              </button>
            </li>
          </ul>
        )}

        {step === 1 && (
          <div className="space-y-2.5">
            {places.map((place) => (
              <button key={place} type="button" className={`${choice} py-7 text-xl font-bold`} onClick={() => { set({ place }); go(2); }}>
                {place}
                <span aria-hidden className="text-2xl text-coral">→</span>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <form onSubmit={next}>
            <label className="sr-only" htmlFor="need">Votre projet</label>
            <textarea id="need" rows={4} required value={answers.need} onChange={(e) => set({ need: e.target.value })} placeholder="Ex. : 500 sacs à dos avec mon logo" className={field} />
            <button type="submit" className={`${primary} mt-5`}>Continuer</button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={next} className="space-y-3">
            <label className="sr-only" htmlFor="name">Votre nom</label>
            <input id="name" required autoComplete="name" value={answers.name} onChange={(e) => set({ name: e.target.value })} placeholder="Votre nom" className={field} />
            <label className="sr-only" htmlFor="country">Votre pays</label>
            <input id="country" required autoComplete="country-name" value={answers.country} onChange={(e) => set({ country: e.target.value })} placeholder="Votre pays" className={field} />
            <button type="submit" className={primary}>Voir mon message</button>
          </form>
        )}

        {step === 4 && (
          <div>
            <p className="ml-6 rounded-3xl rounded-br-md bg-cream p-6 text-lg whitespace-pre-line text-jade">{message}</p>
            <a href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" className={`${primary} mt-6 w-full`}>
              Envoyer sur WhatsApp
            </a>
          </div>
        )}
      </div>

      <div className="flex min-h-6 justify-between gap-4 text-sm text-cream/60">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="cursor-pointer hover:text-cream">← Retour</button>
        ) : (
          <span>4 questions, puis WhatsApp</span>
        )}
        <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-cream">Écrire directement</a>
      </div>
    </div>
  );
}
