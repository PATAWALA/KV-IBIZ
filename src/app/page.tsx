import Image from "next/image";
import controle from "@/assets/controle.jpg";
import yiwu from "@/assets/yiwu.jpg";
import { BookingForm } from "@/components/booking-form";
import { Header } from "@/components/header";
import { ReserveLink } from "@/components/reserve-link";
import { StickyCta } from "@/components/sticky-cta";
import { button, h2, wrap } from "@/components/ui";
import { contact, faq, services, stops } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-orange">
          <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-24`}>
            <div>
              <h1 className="text-[clamp(4.2rem,12vw,10rem)]">
                De Yiwu <span className="block text-paper">à chez vous.</span>
              </h1>
              <p className="mt-8 mb-10 max-w-[34ch] text-xl font-medium">
                Votre agent francophone en Chine : il achète, vérifie et expédie vos produits.
              </p>
              <a href="#reserver" className={button}>Réserver mon accompagnement</a>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <Image src={controle} alt="Vérification d'une marchandise, fiche en main" preload sizes="(min-width: 1024px) 384px, 100vw" className="aspect-4/5 w-full border-2 border-ink object-cover" />
              <span className="stamp absolute -bottom-4 -left-2 bg-paper text-xl text-cobalt">Vérifié avant départ</span>
            </div>
          </div>
        </section>

        <section id="services" className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>Ce que nous faisons</h2>
          <ul className="mt-12 border-t-2 border-ink">
            {services.map((s) => (
              <li key={s.service} className="border-b-2 border-ink">
                <ReserveLink service={s.service} className="grid items-center gap-x-8 gap-y-1 py-7 transition-colors hover:bg-signal md:grid-cols-[1fr_1fr_40px] md:px-4">
                  <h3 className="text-3xl sm:text-4xl">{s.service}</h3>
                  <p>{s.text}</p>
                  <span aria-hidden className="hidden text-right text-2xl md:block">→</span>
                </ReserveLink>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-cobalt py-20 text-paper sm:py-28">
          <div className={wrap}>
            <h2 className={h2}>Le trajet</h2>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {stops.map((stop, i) => (
                <li key={stop.title} className="border-t-4 border-dashed border-paper/50 pt-5">
                  <p className="font-display text-6xl font-black text-signal">{i + 1}</p>
                  <h3 className="mt-3 mb-2 text-3xl">{stop.title}</h3>
                  <p className="text-paper/85">{stop.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <figure>
          <Image src={yiwu} alt="Le quartier des marchés de Yiwu" sizes="100vw" className="h-64 w-full object-cover sm:h-[440px]" />
          <figcaption className="bg-ink py-5 text-paper">
            <div className={`${wrap} flex flex-wrap justify-between gap-3`}>
              <span>Notre base : {contact.address}</span>
              <a href={contact.tiktok} target="_blank" rel="noopener" className="font-semibold text-signal underline underline-offset-4">Nous voir sur TikTok ↗</a>
            </div>
          </figcaption>
        </figure>

        <section id="reserver" className={`${wrap} grid items-start gap-12 py-20 sm:py-28 lg:grid-cols-2`}>
          <div>
            <h2 className={h2}>Parlons de votre projet</h2>
            <p className="mt-6 max-w-[38ch] text-lg">Quatre réponses, et WhatsApp s&apos;ouvre avec votre message prêt à envoyer.</p>
            <p className="mt-6 font-semibold">
              Ou écrivez-nous : <a className="underline" href={`https://wa.me/${contact.whatsapp}`}>{contact.phone}</a>
            </p>
          </div>
          <BookingForm />
        </section>

        <section id="faq" className="mx-auto w-[min(760px,100%-32px)] pb-20 sm:pb-28">
          <h2 className="mb-6 text-4xl">Questions fréquentes</h2>
          <div className="border-t-2 border-ink">
            {faq.map(([question, answer]) => (
              <details key={question} className="group border-b-2 border-ink py-5">
                <summary className="flex cursor-pointer list-none justify-between gap-4 font-semibold">
                  {question}<span aria-hidden className="group-open:rotate-45">+</span>
                </summary>
                <p className="pt-3">{answer}</p>
              </details>
            ))}
          </div>
          <a href={contact.subscription} target="_blank" rel="noopener" className="mt-6 inline-block font-semibold underline underline-offset-4">
            M&apos;abonner en ligne (83,20 $) ↗
          </a>
        </section>
      </main>

      <footer className="bg-ink pt-12 pb-24 text-paper sm:pb-12">
        <div className={wrap}>
          <a href={contact.shop} target="_blank" rel="noopener" className={button}>Visiter notre boutique ↗</a>
          <p className="mt-8 text-sm">
            KV-IBIZ · <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p className="mt-2 text-xs opacity-70">Maquette proposée pour validation. Photos d&apos;illustration (Unsplash), sauf la vue de Yiwu et le logo.</p>
        </div>
      </footer>
      <StickyCta />
    </>
  );
}
