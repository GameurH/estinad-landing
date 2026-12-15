import type { Locale } from "@/lib/i18n-config";

/** Extra copy for the Retail page sections built around focused product screens. */
const en = {
  trialTag: "Trial",
  trialLink: "14 days, the full product",
  attentionAlt: "Needs attention card: 1 product out of stock, 2 below their reorder point, 2 purchase orders awaiting receiving",
  stock: {
    strong: "Stock you can explain.",
    rest: "Every change is a recorded movement on your own PC.",
    levels: {
      title: "Stock levels",
      body: "Out-of-stock and low items sit at the top, so you reorder before the shelf is empty.",
      alt: "Stock levels in ESTINAD Retail: butter out of stock, ground coffee and table oil low, black olives in stock",
    },
    receive: {
      title: "Receive against the order",
      body: "Receive what arrived, line by line. Each received line becomes a stock movement.",
      alt: "Purchase order BC-2026-121 from Grossiste El Feth, partly received, with buttons to receive the remaining lines",
    },
  },
  day: {
    strong: "Know your day at a glance.",
    rest: "Sales, stock value and what needs you, on one screen.",
    kpis: {
      title: "Today's numbers",
      body: "Revenue, orders, average order, gross profit, items sold and stock value, each compared with yesterday.",
      alt: "Six dashboard cards: revenue 7,840 DA, 8 orders, average order 980 DA, gross profit 2,047 DA, 45 items sold and inventory value 89,648 DA",
    },
    chart: {
      title: "Sales over time",
      body: "Revenue, orders or gross profit for today, the last 7 days or the last 30.",
      alt: "Sales performance chart showing revenue over the last 7 days",
    },
  },
};

export type RetailLinearCopy = typeof en;

const fr: RetailLinearCopy = {
  trialTag: "Essai",
  trialLink: "14 jours, le produit complet",
  attentionAlt: "Carte « À traiter » : 1 produit en rupture, 2 sous leur seuil de réapprovisionnement, 2 bons de commande en attente de réception",
  stock: {
    strong: "Un stock que vous pouvez expliquer.",
    rest: "Chaque changement est un mouvement enregistré sur votre propre PC.",
    levels: {
      title: "Niveaux de stock",
      body: "Les articles en rupture ou en stock bas restent en haut, pour recommander avant que le rayon soit vide.",
      alt: "Niveaux de stock dans ESTINAD Retail : articles en rupture, en stock bas et en stock",
    },
    receive: {
      title: "Réception sur bon de commande",
      body: "Réceptionnez ce qui est arrivé, ligne par ligne. Chaque ligne reçue devient un mouvement de stock.",
      alt: "Bon de commande reçu en partie, avec les boutons pour réceptionner les lignes restantes",
    },
  },
  day: {
    strong: "Votre journée d'un coup d'œil.",
    rest: "Ventes, valeur du stock et ce qui demande votre attention, sur un seul écran.",
    kpis: {
      title: "Les chiffres du jour",
      body: "Chiffre d'affaires, commandes, panier moyen, marge brute, articles vendus et valeur du stock, comparés à la veille.",
      alt: "Tableau de bord d'ESTINAD Retail avec les chiffres du jour",
    },
    chart: {
      title: "Les ventes dans le temps",
      body: "Chiffre d'affaires, commandes ou marge brute sur aujourd'hui, les 7 derniers jours ou les 30 derniers.",
      alt: "Graphique des ventes sur les 7 derniers jours",
    },
  },
};

const ar: RetailLinearCopy = {
  trialTag: "تجربة",
  trialLink: "14 يومًا، المنتج كاملًا",
  attentionAlt: "بطاقة «يحتاج انتباهك»: منتج نافد، ومنتجان تحت حد إعادة الطلب، وأمرا شراء بانتظار الاستلام",
  stock: {
    strong: "مخزون يمكنك تفسيره.",
    rest: "كل تغيير حركة مسجّلة على حاسوبك الخاص.",
    levels: {
      title: "مستويات المخزون",
      body: "تظهر المنتجات النافدة والمنخفضة في الأعلى، لتعيد الطلب قبل أن يفرغ الرف.",
      alt: "مستويات المخزون في ESTINAD Retail مع المنتجات النافدة والمنخفضة والمتوفرة",
    },
    receive: {
      title: "الاستلام وفق أمر الشراء",
      body: "استلم ما وصل سطرًا بسطر. يصبح كل سطر مستلَم حركة مخزون.",
      alt: "أمر شراء مستلَم جزئيًا مع أزرار لاستلام الأسطر المتبقية",
    },
  },
  day: {
    strong: "يومك في لمحة.",
    rest: "المبيعات وقيمة المخزون وما يحتاج انتباهك، في شاشة واحدة.",
    kpis: {
      title: "أرقام اليوم",
      body: "الإيرادات والطلبات ومتوسط الطلب والربح الإجمالي والمنتجات المبيعة وقيمة المخزون، مقارنةً بالأمس.",
      alt: "لوحة تحكم ESTINAD Retail مع أرقام اليوم",
    },
    chart: {
      title: "المبيعات عبر الوقت",
      body: "الإيرادات أو الطلبات أو الربح الإجمالي لليوم أو لآخر 7 أيام أو لآخر 30 يومًا.",
      alt: "مخطط المبيعات لآخر 7 أيام",
    },
  },
};

export const retailLinear: Record<Locale, RetailLinearCopy> = { en, fr, ar };
