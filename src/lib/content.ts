export const contact = {
  whatsapp: "8618363006716", // à confirmer avec le client
  phone: "+86 183 6300 6716",
  email: "info@expertsourcings.com", // à confirmer avec le client
  address: "District de Futian, Yiwu, Chine",
  tiktok: "https://www.tiktok.com/@expertensourcingchine",
  shop: "https://www.kingsourcings.com",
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

export const services: { service: ServiceName; text: string }[] = [
  { service: "Sourcing et achats", text: "Nous trouvons et achetons vos produits, que vous soyez en Chine ou non." },
  { service: "Contrôle qualité", text: "Inspection en usine et vérification avant l'expédition." },
  { service: "Guide et interprète", text: "À vos côtés à Yiwu, Guangzhou et Shenzhen." },
  { service: "Formation", text: "Importer de Chine et acheter sur Alibaba." },
  { service: "Conseil business", text: "Cadrer votre projet avant de dépenser." },
];

export const stops = [
  { title: "Vous décrivez", text: "Le produit, la quantité, votre budget." },
  { title: "Nous cherchons", text: "Et vous présentons les options." },
  { title: "Nous vérifions", text: "Après l'achat, avant le départ." },
  { title: "Nous expédions", text: "Avec un transitaire partenaire." },
];

export const faq = [
  ["Dois-je venir en Chine ?", "Non. Nous pouvons chercher et acheter pour vous. Si vous venez, nous vous accompagnons."],
  ["Combien ça coûte ?", "L'abonnement est de 83,20 $ pour 6 mois, remboursé si vous passez une commande d'au moins 1 000 $. Les frais de service sont distincts et dépendent de votre demande."],
  ["Dans quelles langues échange-t-on ?", "Français, anglais ou arabe."],
  ["Comment payer ?", "En ligne pour l'abonnement, ou sur demande par virement, Western Union, MoneyGram, Alipay ou WeChat Pay."],
];

export const places = ["Dans mon pays", "En Chine, ou j'y viens bientôt"];
