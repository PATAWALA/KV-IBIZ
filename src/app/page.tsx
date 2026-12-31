import Image from "next/image";
import port from "@/assets/port.jpg";
import yiwu from "@/assets/yiwu.jpg";
import { BookingForm } from "@/components/booking-form";
import { Header } from "@/components/header";
import { ReserveLink } from "@/components/reserve-link";
import { StickyCta } from "@/components/sticky-cta";
import { button, h2, kicker, section, wrap } from "@/components/ui";
import { contact, faq, pains, plans, services, steps } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate pt-13 pb-10 text-white sm:pt-24 sm:pb-14">
          <Image src={port} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-night/95 via-night/75 to-night/40" />
          <div className={wrap}>
            <p className={`${kicker} text-peach`}>Agent de sourcing basé à Yiwu · Accompagnement en français</p>
            <h1 className="max-w-[17ch] text-[clamp(2.3rem,5.6vw,4.3rem)] font-extrabold">
              Achetez en Chine avec quelqu&apos;un <em className="text-peach not-italic">sur place</em>, qui parle votre langue.
            </h1>
            <p className="mt-5 mb-8 max-w-[56ch] text-lg text-slate-200">
              Nous trouvons vos produits, accompagnons vos achats, vérifions la marchandise avant son départ et vous
              guidons dans les marchés et les usines.
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row">
              <a href="#reserver" className={button}>Réserver mon accompagnement</a>
              <a href="#services" className={`${button} !bg-transparent ring-1 ring-white/55 ring-inset`}>Voir ce que nous faisons</a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-14 gap-y-4 border-t border-white/20 pt-7 text-[.95rem] text-slate-300 sm:mt-16">
              {[["Yiwu", "Guangzhou · Shenzhen"], ["3 langues", "Français · Anglais · Arabe"], ["Du produit", "à l'expédition"]].map(([big, small]) => (
                <li key={big}>
                  <b className="block font-display text-2xl font-extrabold text-white">{big}</b>
                  {small}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={section}>
          <div className={wrap}>
            <h2 className={h2}>Importer de Chine à distance, c&apos;est envoyer son argent à l&apos;aveugle.</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {pains.map(([title, text]) => (
                <article key={title} className="border-t-[3px] border-brand pt-4">
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p className="text-muted">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className={`${section} bg-sand`}>
          <div className={wrap}>
            <p className={`${kicker} text-brand`}>Nos services</p>
            <h2 className={h2}>Cinq façons de sécuriser vos achats</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <article key={s.service} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
                  <Image src={s.image} alt={s.alt} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" className="aspect-3/2 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5.5">
                    <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
                    <p className="text-muted">{s.text}</p>
                    <ReserveLink service={s.service} className="mt-auto pt-3.5 font-semibold text-brand">Demander ce service →</ReserveLink>
                  </div>
                </article>
              ))}
              <article className="flex flex-col justify-center rounded-2xl bg-navy p-5.5 text-white">
                <h3 className="mb-2 text-xl font-semibold">Vous ne savez pas lequel choisir ?</h3>
                <p className="mb-5 text-slate-300">Décrivez votre projet en une minute. Nous vous orientons vers le bon service.</p>
                <ReserveLink service="Je ne sais pas encore" className={button}>Décrire mon projet</ReserveLink>
              </article>
            </div>
          </div>
        </section>

        <section id="methode" className={section}>
          <div className={`${wrap} grid items-center gap-8 lg:grid-cols-2 lg:gap-14`}>
            <div>
              <p className={`${kicker} text-brand`}>Comment ça marche</p>
              <h2 className={h2}>De votre idée à votre marchandise</h2>
              <ol>
                {steps.map(([title, text], i) => (
                  <li key={title} className="relative pb-6 pl-15">
                    <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-navy font-semibold text-white">{i + 1}</span>
                    <h3 className="mb-1 text-xl font-semibold">{title}</h3>
                    <p className="text-muted">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Image src={port} alt="Porte-conteneurs en cours de chargement" sizes="(min-width: 1024px) 550px, 100vw" className="aspect-3/2 w-full rounded-2xl object-cover lg:aspect-4/5" />
          </div>
        </section>

        <section className={`${section} bg-navy text-white`}>
          <div className={wrap}>
            <p className={`${kicker} text-peach`}>Deux formules de sourcing</p>
            <h2 className={h2}>Que vous soyez chez vous ou déjà en Chine</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {plans.map((plan) => (
                <article key={plan.tag} className="rounded-2xl border border-white/15 bg-white/5 p-8">
                  <span className="mb-4 inline-block rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-navy">{plan.tag}</span>
                  <h3 className="mb-2 text-xl font-semibold">{plan.title}</h3>
                  <p className="mb-6 text-slate-300">{plan.text}</p>
                  <ReserveLink service="Sourcing et achats" place={plan.place} className={button}>Choisir ce forfait</ReserveLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={section}>
          <div className={`${wrap} grid items-center gap-8 lg:grid-cols-2 lg:gap-14`}>
            <Image src={yiwu} alt="Le quartier des marchés de Yiwu" sizes="(min-width: 1024px) 550px, 100vw" className="order-2 w-full rounded-2xl lg:order-none" />
            <div>
              <p className={`${kicker} text-brand`}>Notre base</p>
              <h2 className={h2}>Yiwu, le grand marché de gros de la Chine</h2>
              <p className="mb-3.5">Notre équipe est installée dans le district de Futian, à Yiwu. Nous nous déplaçons aussi à Guangzhou et Shenzhen.</p>
              <a href={contact.tiktok} target="_blank" rel="noopener" className="font-semibold text-brand underline">Voyez-nous sur le terrain, sur TikTok →</a>
            </div>
          </div>
        </section>

        <section id="tarifs" className={`${section} bg-sand`}>
          <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]`}>
            <div>
              <p className={`${kicker} text-brand`}>Abonnement aux services</p>
              <h2 className={`${h2} !mb-2.5`}>83,20 $ pour 6 mois</h2>
              <p>Renouvelable. <strong>Remboursé si vous passez une commande d&apos;au moins 1 000 $.</strong></p>
              <p className="mt-3 text-sm text-muted">Les frais d&apos;abonnement sont distincts des frais de service, communiqués selon votre demande.</p>
            </div>
            <div>
              <a href={contact.subscription} target="_blank" rel="noopener" className={button}>M&apos;abonner en ligne</a>
              <p className="mt-3 text-sm text-muted">Autres moyens sur demande : virement, Western Union, MoneyGram, Alipay, WeChat Pay.</p>
            </div>
          </div>
        </section>

        <section id="faq" className={section}>
          <div className="mx-auto w-[min(760px,100%-40px)]">
            <h2 className={h2}>Les questions qu&apos;on nous pose</h2>
            {faq.map(([question, answer]) => (
              <details key={question} className="border-b border-line py-4.5">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="pt-2.5 text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="reserver" className={`${section} bg-navy text-white`}>
          <div className={`${wrap} grid items-start gap-8 lg:grid-cols-2 lg:gap-14`}>
            <div>
              <p className={`${kicker} text-peach`}>Réservation</p>
              <h2 className={h2}>Parlez-nous de votre projet</h2>
              <p>Remplissez le formulaire : WhatsApp s&apos;ouvre avec votre message déjà rédigé. Il ne vous reste qu&apos;à l&apos;envoyer.</p>
              <ul className="mt-7 space-y-2">
                <li>WhatsApp / WeChat : <a className="underline" href={`https://wa.me/${contact.whatsapp}`}>{contact.phone}</a></li>
                <li>E-mail : <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a></li>
                <li>{contact.address}</li>
              </ul>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="bg-night pt-9 pb-24 text-slate-300 sm:pb-9">
        <div className={wrap}>
          <p><b>KV-IBIZ</b> · Sourcing et achats en Chine · Yiwu</p>
          <p className="text-sm opacity-80">Maquette proposée pour validation. Photos d&apos;illustration (Unsplash), sauf la vue de Yiwu et le logo.</p>
        </div>
      </footer>
      <StickyCta />
    </>
  );
}
