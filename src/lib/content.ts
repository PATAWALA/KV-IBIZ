import type { StaticImageData } from "next/image";
import atelier from "@/assets/atelier.jpg";
import cartons from "@/assets/cartons.jpg";
import controle from "@/assets/controle.jpg";
import guangzhou from "@/assets/guangzhou.jpg";
import usine from "@/assets/usine.jpg";

export const contact = {
  whatsapp: "8618363006716", // à confirmer avec le client
  phone: "+86 183 6300 6716",
  email: "info@expertsourcings.com", // à confirmer avec le client
  address: "District de Futian, Yiwu, Zhejiang, Chine",
  tiktok: "https://www.tiktok.com/@expertensourcingchine",
  subscription: "https://www.kingsourcings.com/products/subscription-to-our-services",
};

export const serviceNames = [
  "Sourcing et achats",
  "Contrôle qualité",
  "Guide et interprète",
  "Formation",
  "Conseil business",
  "Je ne sais pas encore",
] as const;
export type ServiceName = (typeof serviceNames)[number];

export const places = [
  "Non, je suis dans mon pays",
  "Oui, je suis en Chine ou je viens bientôt",
] as const;
export type Place = (typeof places)[number];

export const budgets = ["Moins de 1 000 $", "1 000 à 5 000 $", "5 000 à 20 000 $", "Plus de 20 000 $", "À définir"];

type Service = { service: ServiceName; title: string; text: string; image: StaticImageData; alt: string };

export const services: Service[] = [
  { service: "Sourcing et achats", title: "Sourcing et achats", image: cartons, alt: "Préparation d'une commande dans un stock de cartons",
    text: "Vous décrivez le produit, nous le cherchons et l'achetons pour vous. L'expédition se fait avec des transitaires partenaires." },
  { service: "Contrôle qualité", title: "Contrôle qualité", image: controle, alt: "Contrôleur qui remplit une fiche de vérification",
    text: "Inspection dans les usines et vérification de vos produits avant l'expédition." },
  { service: "Guide et interprète", title: "Guide et interprète", image: guangzhou, alt: "Vue de Guangzhou au coucher du soleil",
    text: "Vous venez en Chine ? Nous vous accompagnons à Yiwu, Guangzhou, Shenzhen et dans les usines." },
  { service: "Formation", title: "Formation à l'import", image: atelier, alt: "Chaîne d'assemblage dans une usine",
    text: "Apprenez à importer de Chine et à acheter sur Alibaba et les autres sites chinois." },
  { service: "Conseil business", title: "Conseil business Chine", image: usine, alt: "Ouvriers sur une ligne de production",
    text: "Des conseils commerciaux de base pour lancer ou cadrer votre projet avant de dépenser." },
];

export const pains = [
  ["« Ce fournisseur est-il sérieux ? »", "Sur une photo, un atelier et un simple revendeur se ressemblent. Une visite sur place fait la différence."],
  ["« Vais-je recevoir ce que j'ai commandé ? »", "Une fois le conteneur parti, il est trop tard. Les produits se vérifient avant l'expédition."],
  ["« Comment négocier sans parler chinois ? »", "Sans interprète, on comprend à moitié les prix, les quantités et les délais."],
];

export const stops = [
  { place: "Chez vous", title: "Vous décrivez", text: "Produit, quantité, budget et pays de destination." },
  { place: "Yiwu", title: "Nous cherchons", text: "Nous identifions les fournisseurs et vous présentons les options." },
  { place: "Usine", title: "Nous achetons", text: "Après votre accord, nous passons la commande." },
  { place: "Inspection", title: "Nous vérifions", text: "Les produits sont contrôlés avant leur départ." },
  { place: "Transitaire", title: "Nous expédions", text: "Votre marchandise part avec un transitaire partenaire." },
];

export const plans: { tag: string; title: string; text: string; place: Place }[] = [
  { tag: "Forfait 1", title: "Vous n'êtes pas en Chine", place: places[0],
    text: "Nous cherchons, achetons et vérifions pour vous. Vous suivez tout depuis votre pays." },
  { tag: "Forfait 2", title: "Vous êtes en Chine", place: places[1],
    text: "Nous vous accompagnons sur les marchés et dans les usines, pour acheter à vos côtés." },
];

export const faq = [
  ["Dois-je venir en Chine ?", "Non. Avec le forfait 1, nous gérons la recherche et les achats pendant que vous restez dans votre pays. Si vous venez, nous vous accompagnons."],
  ["Qui s'occupe de l'expédition ?", "Des transitaires partenaires, après les achats."],
  ["Vérifiez-vous la marchandise ?", "Oui, nous proposons l'inspection en usine et la vérification des produits avant l'expédition."],
  ["Dans quelles langues échange-t-on ?", "Français, anglais ou arabe."],
  ["Combien ça coûte ?", "L'abonnement est à 83,20 $ pour 6 mois. Les frais de service dépendent de votre demande : écrivez-nous pour les connaître avant de vous engager."],
];
