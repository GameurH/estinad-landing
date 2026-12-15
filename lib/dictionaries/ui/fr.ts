import type { UiCopy } from "./en";

/** Textes d'interface du site v3 : navigation, sections d'accueil et parcours. */
export const uiFr: UiCopy = {
  skip: "Aller au contenu",
  menuOpen: "Ouvrir le menu",
  menuClose: "Fermer le menu",
  mainNav: "Principal",
  theme: { label: "Thème", light: "Clair", dark: "Sombre", system: "Auto" },
  locale: { label: "Langue", short: { en: "EN", fr: "FR", ar: "ع" } },
  drawer: { products: "Produits", explore: "Explorer", secondaryCta: "Réserver une démo" },
  home: {
    productLine: {
      eyebrow: "La gamme",
      title: "Un produit ciblé pour chaque type de commerce.",
      body: "Chaque produit fonctionne d'abord sur votre propre PC et indique clairement où il en est.",
      swipeHint: "Faites défiler pour voir les cinq",
    },
    flagship: {
      eyebrow: "Disponible aujourd'hui",
      title: "ESTINAD Retail fait tourner la caisse d'un magasin sur un PC du magasin.",
      body: "Vendez, réceptionnez les livraisons, comptez le stock et clôturez la journée, avec ou sans internet.",
      cta: "Découvrir ESTINAD Retail",
    },
    principle: {
      eyebrow: "Hors ligne d'abord",
      title: "Votre magasin continue de fonctionner quand la ligne coupe.",
    },
    workflow: {
      eyebrow: "Le parcours du stock",
      title: "Du fournisseur à la fin de journée, en cinq écrans.",
      cta: "Voir chaque étape dans ESTINAD Retail",
    },
    equipment: {
      eyebrow: "Équipement et installation",
      title: "Utilisez votre matériel, ou demandez-nous un kit testé.",
      body: "Nous vérifions votre PC, votre imprimante et votre scanner avec ESTINAD Retail, ou nous chiffrons un kit et une date d'installation. Sans panier, sans surprise.",
      primary: "Vérifier mon équipement",
      secondary: "Voir les kits",
    },
  },
  workflow: {
    step: "Étape",
    of: "sur",
    alts: {
      purchase: "Un bon de commande dans ESTINAD Retail avec son fournisseur, son statut et le coût de chaque ligne",
      receive: "Un bon de commande réceptionné ligne par ligne, avec les lignes restant à réceptionner",
      stock: "Les niveaux de stock regroupés par statut, ruptures et stocks faibles en premier",
      sell: "Les tuiles produits de la caisse avec les alertes de rupture et de stock faible",
      understand: "Le tableau de bord avec le chiffre d'affaires du jour et les points qui demandent votre attention",
      till: "La commande en cours sur la caisse ESTINAD Retail, prête à être payée",
    },
  },
  retail: {
    seeAllQuestions: "Toutes les questions",
    pricingNote: "Prix hors taxes. Un magasin, un serveur et une caisse inclus.",
  },
  pricingPage: {
    pilot: "Vous lancez un pilote sur plusieurs magasins ? Parlez-nous d'un tarif pilote.",
    faqTitle: "Questions sur les tarifs",
  },
  form: { reference: "Votre référence", sending: "Envoi…" },
  partners: {
    who: "Pour qui",
    does: "Le rôle du partenaire",
    provides: "Ce qu'apporte ESTINAD",
    commercial: "Conditions commerciales et formation",
  },
  statusSuffix: { available: "Disponible", beta: "Bêta", development: "En développement", coming_soon: "Bientôt", planned: "Prévu" },
};
