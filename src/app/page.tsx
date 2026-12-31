import Image from "next/image";
import controle from "@/assets/controle.jpg";
import port from "@/assets/port.jpg";
import yiwu from "@/assets/yiwu.jpg";
import { BookingForm } from "@/components/booking-form";
import { Header } from "@/components/header";
import { ReserveLink } from "@/components/reserve-link";
import { StickyCta } from "@/components/sticky-cta";
import { button, h2, kicker, wrap } from "@/components/ui";
import { contact, faq, pains, plans, services, stops } from "@/lib/content";

const ticker = ["Sourcing", "Achats", "Contrôle qualité", "Guide & interprète", "Formation", "Expédition"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Accroche : un conteneur et son bordereau */}
        <section className="corrugated overflow-hidden border-b-2 border-ink bg-orange">
          <div className={`${wrap} grid items-center gap-12 py-12 lg:grid-cols-[1.35fr_1fr] lg:py-20`}>
            <div>
              <p className={kicker}>Agent de sourcing francophone · Yiwu, Chine</p>
              <h1 className="text-[clamp(4rem,11.5vw,9.5rem)]">
                De Yiwu <span className="block text-paper">à chez vous.</span>
              </h1>
              <p className="mt-6 mb-8 max-w-[46ch] text-lg font-medium">
                Vous achetez en Chine. Nous sommes sur place pour chercher vos produits, les acheter, les vérifier et les
                faire partir.
              </p>
              <a href="#reserver" className={button}>Ouvrir mon dossier</a>
            </div>

            <div className="relative mx-auto w-full max-w-md rotate-2 border-2 border-ink bg-paper shadow-[10px_10px_0_var(--color-ink)]">
              <div className="flex justify-between border-b-2 border-ink px-4 py-2 font-mono text-[11px] font-semibold uppercase">
                <span>Bordereau de mission</span>
                <span>KV-IBIZ</span>
              </div>
              <Image src={controle} alt="Vérification d'une marchandise, fiche en main" preload sizes="(min-width: 1024px) 440px, 100vw" className="aspect-4/3 w-full border-b-2 border-ink object-cover" />
              <dl className="font-mono text-[13px]">
                {[["Départ", "Yiwu · Guangzhou · Shenzhen"], ["Destination", "Votre pays"], ["Langues", "Français · Anglais · Arabe"]].map(([term, value]) => (
                  <div key={term} className="flex justify-between gap-4 border-b border-dashed border-ink/40 px-4 py-3 last:border-0">
                    <dt className="uppercase opacity-60">{term}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <span className="stamp absolute top-14 -right-3 bg-paper/90 text-xl text-cobalt">Vérifié avant départ</span>
            </div>
          </div>
        </section>

        <div className="overflow-hidden border-b-2 border-ink bg-ink py-3 text-paper" aria-hidden>
          <div className="flex w-max animate-ticker font-display text-2xl font-black uppercase">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex">
                {[...ticker, ...ticker].map((word, i) => (
                  <span key={i} className="flex items-center gap-8 pr-8">{word}<span className="size-2.5 bg-orange" /></span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* Les doutes, en grandes lignes */}
        <section className={`${wrap} py-16 sm:py-24`}>
          <h2 className={`${h2} max-w-[14ch]`}>Payer sans voir, c&apos;est ça le vrai risque.</h2>
          <div className="mt-10 border-t-2 border-ink">
            {pains.map(([question, answer]) => (
              <div key={question} className="grid gap-2 border-b-2 border-ink py-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
                <h3 className="text-3xl leading-none normal-case sm:text-4xl">{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Le trajet : la ligne relie les cinq étapes */}
        <section id="trajet" className="border-y-2 border-ink bg-cobalt py-16 text-paper sm:py-24">
          <div className={wrap}>
            <p className={`${kicker} text-signal`}>Comment ça marche</p>
            <h2 className={h2}>Le trajet de votre commande</h2>
            <ol className="mt-14 ml-5 grid lg:ml-0 lg:grid-cols-5">
              {stops.map((stop, i) => (
                <li key={stop.place} className="relative border-l-4 border-dashed border-paper/50 pb-10 pl-8 last:border-transparent last:pb-0 lg:border-t-4 lg:border-l-0 lg:pt-9 lg:pr-6 lg:pb-0 lg:pl-0 lg:last:border-paper/50">
                  <span className="absolute top-0 -left-[22px] grid size-10 place-items-center border-2 border-ink bg-signal font-mono text-sm font-semibold text-ink lg:-top-[22px] lg:left-0">{i + 1}</span>
                  <p className="font-mono text-xs uppercase tracking-widest text-signal">{stop.place}</p>
                  <h3 className="mt-2 mb-3 text-3xl">{stop.title}</h3>
                  <p className="text-[15px] text-paper/80">{stop.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Les services, comme les lignes d'un manifeste */}
        <section id="services" className={`${wrap} py-16 sm:py-24`}>
          <p className={kicker}>Manifeste des services</p>
          <h2 className={h2}>Chargez ce qu&apos;il vous faut</h2>
          <ul className="mt-10 border-t-2 border-ink">
            {services.map((s, i) => (
              <li key={s.service} className="border-b-2 border-ink">
                <ReserveLink service={s.service} className="group grid items-center gap-x-8 gap-y-3 py-6 transition-colors hover:bg-signal md:grid-cols-[60px_1fr_1.1fr_180px] md:px-4">
                  <span className="font-mono text-sm font-semibold">0{i + 1}</span>
                  <h3 className="text-4xl">{s.title}</h3>
                  <p className="text-[15px]">{s.text}</p>
                  <Image src={s.image} alt="" sizes="(min-width: 768px) 180px, 100vw" className="h-44 w-full border-2 border-ink object-cover grayscale transition group-hover:grayscale-0 md:h-28" />
                  <span className="font-mono text-xs font-semibold uppercase underline underline-offset-4 md:col-start-2">Ajouter à mon dossier →</span>
                </ReserveLink>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {plans.map((plan, i) => (
              <article key={plan.tag} className={`corrugated border-2 border-ink p-7 sm:p-9 ${i ? "bg-signal" : "bg-orange"}`}>
                <p className={kicker}>{plan.tag}</p>
                <h3 className="mb-3 text-4xl">{plan.title}</h3>
                <p className="mb-7 font-medium">{plan.text}</p>
                <ReserveLink service="Sourcing et achats" place={plan.place} className={`${button} !bg-paper`}>Choisir ce forfait</ReserveLink>
              </article>
            ))}
          </div>
        </section>

        {/* Yiwu, plein cadre */}
        <section className="border-y-2 border-ink">
          <Image src={yiwu} alt="Le quartier des marchés de Yiwu" sizes="100vw" className="h-64 w-full object-cover sm:h-[420px]" />
          <div className="grid border-t-2 border-ink md:grid-cols-2">
            <div className="bg-ink p-8 text-paper sm:p-12">
              <p className={`${kicker} text-orange`}>Notre base</p>
              <h2 className="text-6xl sm:text-7xl">Futian, Yiwu</h2>
              <p className="mt-4 max-w-[44ch]">Au cœur du grand marché de gros. Nous nous déplaçons aussi à Guangzhou et Shenzhen.</p>
              <a href={contact.tiktok} target="_blank" rel="noopener" className="mt-5 inline-block font-mono text-sm font-semibold uppercase text-signal underline underline-offset-4">Voir le terrain sur TikTok →</a>
            </div>
            <Image src={port} alt="Porte-conteneurs en cours de chargement" sizes="(min-width: 768px) 50vw, 100vw" className="h-full max-h-96 w-full object-cover md:max-h-none" />
          </div>
        </section>

        {/* Abonnement, comme un billet détachable */}
        <section id="tarifs" className={`${wrap} py-16 sm:py-24`}>
          <div className="grid border-2 border-ink bg-white md:grid-cols-[1.6fr_1fr]">
            <div className="p-7 sm:p-10">
              <p className={kicker}>Abonnement aux services · 6 mois renouvelables</p>
              <p className="font-display text-[clamp(5rem,13vw,10rem)] leading-none font-black">83,20 $</p>
              <p className="mt-2 text-sm">Les frais d&apos;abonnement sont distincts des frais de service, communiqués selon votre demande.</p>
            </div>
            <div className="flex flex-col items-start justify-center gap-6 border-t-2 border-dashed border-ink p-7 sm:p-10 md:border-t-0 md:border-l-2">
              <span className="stamp text-2xl text-orange">Remboursé dès 1 000 $ de commande</span>
              <a href={contact.subscription} target="_blank" rel="noopener" className={button}>M&apos;abonner en ligne</a>
              <p className="text-sm">Ou par virement, Western Union, MoneyGram, Alipay, WeChat Pay sur demande.</p>
            </div>
          </div>
        </section>

        <section id="faq" className={`${wrap} grid gap-8 pb-16 sm:pb-24 lg:grid-cols-[1fr_1.4fr]`}>
          <h2 className={h2}>Avant de charger</h2>
          <div className="border-t-2 border-ink">
            {faq.map(([question, answer]) => (
              <details key={question} className="group border-b-2 border-ink py-5">
                <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-semibold">
                  {question}<span className="font-mono group-open:rotate-45">+</span>
                </summary>
                <p className="pt-3">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="reserver" className="corrugated border-t-2 border-ink bg-cobalt py-16 sm:py-24">
          <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1fr_1.25fr]`}>
            <div className="text-paper">
              <p className={`${kicker} text-signal`}>Réservation</p>
              <h2 className={h2}>Ouvrez votre dossier</h2>
              <p className="mt-5 max-w-[40ch]">Remplissez le bon : WhatsApp s&apos;ouvre avec votre message déjà rédigé. Il ne vous reste qu&apos;à l&apos;envoyer.</p>
              <ul className="mt-8 space-y-2 font-mono text-sm">
                <li>WhatsApp / WeChat : <a className="underline" href={`https://wa.me/${contact.whatsapp}`}>{contact.phone}</a></li>
                <li>E-mail : <a className="break-all underline" href={`mailto:${contact.email}`}>{contact.email}</a></li>
                <li>{contact.address}</li>
              </ul>
            </div>
            <div className="border-2 border-ink bg-paper shadow-[10px_10px_0_var(--color-ink)]">
              <div className="flex justify-between border-b-2 border-ink bg-signal px-5 py-2.5 font-mono text-xs font-semibold uppercase sm:px-8">
                <span>Bon de mission</span>
                <span>À remplir</span>
              </div>
              <BookingForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-ink bg-ink pt-10 pb-24 text-paper sm:pb-10">
        <div className={wrap}>
          <p className="font-display text-[clamp(4rem,16vw,13rem)] leading-none font-black uppercase">KV-IBIZ</p>
          <p className="mt-3 font-mono text-xs opacity-70">Maquette proposée pour validation. Photos d&apos;illustration (Unsplash), sauf la vue de Yiwu et le logo.</p>
        </div>
      </footer>
      <StickyCta />
    </>
  );
}
