import type { RetailLandingCopy } from "./en";

/** Textes de la page produit ESTINAD Retail. */
export const retailLandingFr: RetailLandingCopy = {
  hero: {
    status: "Disponible",
    title: "Chaque vente, chaque produit, chaque caisse. Sous contrôle.",
    body: "ESTINAD Retail fait tourner vos caisses, votre stock et votre équipe sur un serveur installé dans votre magasin. Chaque vente y est contrôlée et enregistrée : vous savez expliquer chaque chiffre de votre stock.",
    primaryCta: "Démarrer l'essai de 14 jours",
    secondaryCta: "Voir les tarifs",
    requirements: "PC Windows 10 ou 11. Sans carte bancaire. Installation à distance incluse.",
    tillAlt: "La caisse ESTINAD Retail avec un panier de sept articles d'épicerie pour 1 865 DA",
    dashboardAlt: "Le tableau de bord ESTINAD Retail avec le chiffre d'affaires du jour, les commandes et les points à surveiller",
    notes: [
      "La vente est réglée sur le PC du magasin",
      "Les articles en rupture ou presque sont signalés à la caisse",
    ],
  },
  facts: [
    { title: "Sur votre propre PC", body: "Vos ventes et votre stock résident sur un serveur dans votre magasin." },
    { title: "14 jours, le produit complet", body: "Sans carte. Nous vous accompagnons pendant la première heure." },
    { title: "Arabe, français, anglais", body: "Changez de langue à la caisse. L'arabe se lit de droite à gauche." },
    { title: "Installation et assistance", body: "Installation à distance partout. WhatsApp et téléphone, du dimanche au jeudi." },
  ],
  offline: {
    title: "Une équipe. Un seul système.",
    titleRest: "Tout est synchronisé.",
    body: "Toutes les caisses et les appareils des employés fonctionnent avec le serveur installé dans votre magasin, réunissant les ventes, le stock et la gestion au sein d'un système unifié. Les caissiers effectuent leurs ventes en toute fluidité, les responsables de stock suivent les mouvements des produits depuis leur tablette et les gérants disposent d'une vue claire sur l'activité quotidienne du magasin.",
    server: "Serveur du magasin",
    chapters: ["Encaissement", "Livraison"],
    people: {
      cashier: {
        initial: "S",
        name: "Samir",
        role: "Caisse 1",
      },
      cashier2: {
        initial: "A",
        name: "Amine",
        role: "Caisse 2",
      },
      stock: {
        initial: "K",
        name: "Karim",
        role: "Stock",
      },
      manager: {
        initial: "N",
        name: "Nabil",
        role: "Gérant",
      },
    },
    chips: {
      salePaid: "Vente payée",
      saleRecorded: "Ventes enregistrées",
      stockDown: "Stock mis à jour",
      revenue: "Chiffre d'affaires à jour",
      received: "Livraison reçue",
      stockRecorded: "Mouvement de stock enregistré",
      readyToSell: "Prêt à vendre",
    },
    steps: [
      {
        who: "Caissiers · caisses du comptoir",
        body: "Plusieurs caisses vendent en même temps. Chaque vente est contrôlée sur le stock et enregistrée sur le serveur du magasin.",
      },
      {
        who: "Stock · tablette",
        body: "Compte les rayons et réceptionne les livraisons sur le bon de commande. Le stock est mis à jour au même endroit.",
      },
      {
        who: "Gérant · téléphone",
        body: "Voit le chiffre d'affaires et les ventes évoluer au fil des encaissements.",
      },
      {
        who: "Serveur du magasin",
        body: "Le PC de votre magasin coordonne chaque caisse et chaque appareil, et tient un seul registre des ventes et du stock.",
      },
    ],
    caption: "Une illustration du fonctionnement d'ESTINAD Retail en magasin, pas un enregistrement d'écran. Tablettes et téléphones s'associent au serveur du magasin, et les rôles décident de ce que chacun voit.",
  },
  day: {
    title: "Quatre moments dans la journée d'un magasin.",
    intro: "Ce qui change quand la caisse tourne sur votre propre serveur.",
    withoutLabel: "Avec un cahier et une caisse enregistreuse",
    withLabel: "Avec ESTINAD Retail",
    rows: [
      {
        moment: "Le rush de midi",
        without: "Une seule caisse, une longue file, des ventes notées sur papier.",
        with: "Une deuxième caisse s'ouvre sur un autre PC. Les deux vendent sur le même stock.",
      },
      {
        moment: "Une livraison arrive",
        without: "Une liste papier, saisie quand on a le temps.",
        with: "Réceptionnez-la sur le bon de commande. Chaque article devient un mouvement de stock enregistré.",
      },
      {
        moment: "Le comptage du soir",
        without: "On compte la caisse, l'écart reste un mystère.",
        with: "Comptez la caisse à la fermeture. Le rapport Z montre l'écart.",
      },
      {
        moment: "Un chiffre semble faux",
        without: "Personne ne sait qui l'a modifié.",
        with: "Ouvrez l'article et voyez chaque vente, retour, livraison et inventaire derrière le chiffre.",
      },
    ],
    footnote: "Illustratif. Décrit le fonctionnement du produit, pas un client en particulier.",
  },
  features: {
    title: "De la commande à la vente.",
    intro: "Un cycle complet pour votre magasin.",
    lead: "Cinq étapes connectées pour gérer vos achats, vos réceptions, votre stock, vos ventes et le suivi de votre activité avec ESTINAD Retail.",
    stagesNavLabel: "Étapes du parcours commerce",
    stages: [
      {
        id: "purchase",
        navLabel: "Commander",
        title: "Commandez à vos fournisseurs",
        body: "Rédigez le bon de commande avant l'arrivée de la marchandise : la réception part d'un document clair.",
      },
      {
        id: "receive",
        navLabel: "Réceptionner",
        title: "Réceptionnez ce qui est vraiment arrivé",
        body: "Pointez la livraison sur la commande. Seul ce que vous confirmez entre dans votre stock.",
      },
      {
        id: "stock",
        navLabel: "Gérer le stock",
        title: "Voyez ce qui est en rayon",
        body: "Les quantités par article, avec les stocks bas signalés avant la rupture.",
      },
      {
        id: "sell",
        navLabel: "Vendre",
        title: "Vendez à la caisse",
        body: "Scannez ou cherchez, encaissez en espèces ou enregistrez un paiement CIB ou Edahabia pris sur votre terminal, imprimez le ticket. Le même enregistrement met à jour votre stock.",
      },
      {
        id: "understand",
        navLabel: "Suivre les performances",
        title: "Faites le point sur la journée",
        body: "Chiffre d'affaires, commandes, marge et points à surveiller, sur un seul écran.",
      },
    ],
  },
  pillars: {
    title: "Trois choses que vous pouvez vérifier vous-même.",
    items: [
      {
        title: "Vend sans internet",
        body: "Scan, encaissement, tickets et retours n'attendent ni internet, ni le cloud, ni une vérification de licence.",
        imageAlt: "La caisse ESTINAD Retail avec les articles, les alertes de stock bas et la commande en cours",
      },
      {
        title: "Un stock que vous savez expliquer",
        body: "Chaque changement d'un chiffre de stock est un mouvement enregistré : vente, retour, livraison, inventaire.",
        imageAlt: "L'écran des niveaux de stock d'ESTINAD Retail, groupés par catégorie",
      },
      {
        title: "Une caisse comptée à la fermeture",
        body: "Chacun travaille avec un code PIN et un rôle. Le responsable valide ce qui doit l'être.",
        imageAlt: "",
      },
    ],
    cashIntro: "",
    cashSteps: [
      "Ouvrez la session de caisse avec un fond de caisse",
      "Comptez la caisse à la fermeture",
      "Imprimez les rapports X et Z",
    ],
    cashDetails: [
      "Le caissier se connecte avec son PIN et saisit le fond de caisse. Chaque vente jusqu'à la clôture appartient à cette session.",
      "L'attendu, c'est le fond de caisse plus les ventes en espèces, moins les remboursements en espèces, plus les entrées, moins les sorties. L'écart s'affiche dès que le comptage est saisi.",
      "Le rapport X imprime la session en cours sans la clôturer. Le rapport Z la clôture avec l'argent compté et l'écart.",
    ],
    ledger: {
      title: "Exemple de clôture",
      badge: "Rapport Z",
      currency: "DA",
      float: "Fond de caisse",
      sales: "Ventes espèces",
      refunds: "Remboursements",
      payIns: "Entrées",
      payOuts: "Sorties",
      expected: "Attendu",
      counted: "Compté",
      difference: "Écart",
    },
  },
  start: {
    title: "Cinq étapes jusqu'à votre première vente.",
    intro: "Tout se passe sur un seul PC Windows. Nous restons en ligne pendant la première heure si vous le souhaitez.",
    labels: ["Demander", "Installer", "Ajouter les produits", "Brancher", "Vendre"],
    steps: [
      "Demandez l'essai. Nous envoyons le lien de téléchargement sur WhatsApp le jour ouvré même.",
      "Installez ESTINAD Retail sur un PC Windows 10 ou 11 et démarrez l'essai de 14 jours.",
      "Ajoutez vos produits, ou chargez-les avec nous pendant l'installation.",
      "Branchez votre lecteur de codes-barres et votre imprimante de tickets.",
      "Vendez, puis clôturez votre première session de caisse.",
    ],
  },
  pricing: {
    title: "Un abonnement par magasin.",
    body: "Votre serveur fait tourner votre magasin. Nous le maintenons à jour et nous répondons quand vous appelez.",
    annual: "Annuel",
    monthly: "Mensuel",
    billingLabel: "Période de facturation",
    annualPrice: "39 000 DA",
    annualCadence: "par an, HT",
    annualNote: "34 % de moins qu'au mois",
    monthlyPrice: "4 900 DA",
    monthlyCadence: "par mois, HT",
    monthlyNote: "Arrêtez à la fin de n'importe quel mois payé",
    includedTitle: "Inclus",
    included: [
      "Le serveur du magasin et une caisse",
      "Les mises à jour du logiciel",
      "Assistance WhatsApp et téléphone, du dimanche au jeudi, 9 h – 17 h",
      "Sauvegardes locales planifiées",
      "Installation à distance",
    ],
    extras: [
      { label: "Caisse supplémentaire", annual: "+12 000 DA par an", monthly: "+1 500 DA par mois" },
      { label: "Installation sur place", annual: "15 000 DA, région d'Alger", monthly: "15 000 DA, région d'Alger" },
    ],
    payment: "Paiement par virement, ou en espèces ou par chèque à l'activation. Votre licence est émise le jour ouvré même.",
    details: "Détail des tarifs",
  },
  faq: {
    title: "Les questions que les commerçants posent d'abord.",
    items: [
      {
        q: "Fonctionne-t-il sans internet ?",
        a: "Oui. La vente, le stock et les rapports tournent sur le serveur de votre magasin. Internet sert seulement à activer la licence et à télécharger les mises à jour.",
      },
      {
        q: "Accepte-t-il les cartes CIB et Edahabia ?",
        a: "Il enregistre les paiements pris sur votre propre terminal : espèces, CIB, Edahabia, chèque, QR ou paiement mixte. Il ne traite pas les cartes lui-même.",
      },
      {
        q: "De quel matériel ai-je besoin ?",
        a: "Un PC Windows 10 ou 11, une imprimante de tickets USB 80 mm, un lecteur de codes-barres USB et un tiroir-caisse piloté par l'imprimante. Utilisez votre matériel, ou demandez-nous un kit sur devis.",
      },
      {
        q: "Puis-je gérer plusieurs magasins ?",
        a: "Aujourd'hui : un magasin avec plusieurs caisses. La gestion de plusieurs magasins depuis un compte est prévue, pas disponible.",
      },
      {
        q: "Pourquoi un abonnement et pas une licence unique ?",
        a: "Parce que le travail sur votre logiciel continue après l'installation : mises à jour et assistance. Si vous arrêtez, le logiciel vous prévient d'abord, puis limite certaines fonctions. Les ventes en cours se terminent toujours et vos données restent sur votre serveur.",
      },
      {
        q: "Formez-vous mon personnel ?",
        a: "Oui. Chaque essai comprend une première séance d'une heure en visio, en français ou en arabe. La formation sur place accompagne l'installation sur place dans la région d'Alger.",
      },
      {
        q: "Mes données sont-elles sauvegardées ?",
        a: "Le serveur fait des sauvegardes locales planifiées et vérifie une sauvegarde avant de la restaurer. Gardez aussi une copie sur un autre disque.",
      },
    ],
  },
  final: {
    title: "Essayez-le sur votre propre caisse.",
    body: "Quatorze jours, le produit complet, sur votre propre PC.",
    primaryCta: "Démarrer l'essai de 14 jours",
    secondaryCta: "Parler à l'équipe",
    equipmentTitle: "Pas encore d'équipement ?",
    equipmentBody: "Dites-nous ce que vous avez. Nous le vérifions avec ESTINAD Retail, ou nous vous proposons un kit et une date d'installation.",
    equipmentCta: "Vérifier mon matériel",
    kitCta: "Demander un kit",
  },
};
