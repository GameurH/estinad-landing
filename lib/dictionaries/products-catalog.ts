import type { Locale, ProductSlug } from "@/lib/i18n-config";

export type ProductCategoryGroup = {
  id: string;
  code: string;
  title: string;
  sectors: string;
  description: string;
  products: ProductSlug[];
  companionBadge?: string;
  pairsWith?: {
    label: string;
    items: Array<{ name: string; slug: ProductSlug }>;
  };
};

export type ProductsCatalogCopy = {
  navLabel: string;
  categories: ProductCategoryGroup[];
  closing: {
    eyebrow: string;
    title: string;
    body: string;
    demoCta: string;
    architectureCta: string;
  };
};

const en: ProductsCatalogCopy = {
  navLabel: "Business categories",
  categories: [
    {
      id: "cat-retail",
      code: "01",
      title: "Retail & Shops",
      sectors: "Superettes · Grocery · Clothing · Electronics · Hardware · Pharmacy",
      description:
        "Fast checkout on several tills, supplier receiving, and traceable stock, all on one server in your shop.",
      products: ["retail"],
      pairsWith: {
        label: "Will pair with (in development)",
        items: [{ name: "ESTINAD Central", slug: "central" }],
      },
    },
    {
      id: "cat-hospitality",
      code: "02",
      title: "Restaurants & Cafés",
      sectors: "Counter-service restaurants · Cafés · Fast food · Bakeries",
      description:
        "Fast rush-hour counter ordering, thermal kitchen tickets, and merchant-branded QR menus connected cleanly to one core.",
      products: ["restaurant", "menu"],
    },
    {
      id: "cat-distribution",
      code: "03",
      title: "Wholesale & Distribution",
      sectors: "Wholesale depots · Field van-sales routes",
      description:
        "Depot back-office management, sequential invoicing, and offline route sales reconciled cleanly to the dinar.",
      products: ["distribution"],
      companionBadge: "+ ESTINAD Van · Offline Android field app",
      pairsWith: {
        label: "Will pair with (in development)",
        items: [{ name: "ESTINAD Central", slug: "central" }],
      },
    },
    {
      id: "cat-cloud",
      code: "04",
      title: "Cross-Business Cloud",
      sectors: "In development for every ESTINAD on-site host",
      description:
        "A cloud layer in development for multi-branch owners: remote visibility, backups and online storefronts, on top of your local servers.",
      products: ["central"],
      pairsWith: {
        label: "Will connect with",
        items: [
          { name: "ESTINAD Retail", slug: "retail" },
          { name: "ESTINAD Restaurant", slug: "restaurant" },
          { name: "ESTINAD Distribution", slug: "distribution" },
        ],
      },
    },
  ],
  closing: {
    eyebrow: "One Foundation",
    title: "Built for your sector. Unified underneath.",
    body: "Start with the product built for your counter, depot, or café — and add tills and devices as you grow.",
    demoCta: "Book a demo",
    architectureCta: "Explore architecture",
  },
};

const fr: ProductsCatalogCopy = {
  navLabel: "Catégories d'activité",
  categories: [
    {
      id: "cat-retail",
      code: "01",
      title: "Commerce de détail & Magasins",
      sectors: "Supérettes · Alimentation · Prêt-à-porter · Électronique · Quincaillerie · Pharmacie",
      description:
        "Encaissement rapide sur plusieurs caisses, réception fournisseurs et stock traçable, sur un seul serveur dans votre magasin.",
      products: ["retail"],
      pairsWith: {
        label: "Se complétera avec (en développement)",
        items: [{ name: "ESTINAD Central", slug: "central" }],
      },
    },
    {
      id: "cat-hospitality",
      code: "02",
      title: "Restauration & Cafés",
      sectors: "Restaurants au comptoir · Cafés · Restauration rapide · Boulangeries",
      description:
        "Prise de commande rapide aux heures de pointe, tickets cuisine thermiques et menus QR aux couleurs de l'établissement.",
      products: ["restaurant", "menu"],
    },
    {
      id: "cat-distribution",
      code: "03",
      title: "Distribution & Vente en gros",
      sectors: "Dépôts de gros · Équipes de vente en tournée",
      description:
        "Gestion de dépôt, facturation séquentielle et tournées Android hors ligne rapprochées au dinar près.",
      products: ["distribution"],
      companionBadge: "+ ESTINAD Van · Application terrain Android hors ligne",
      pairsWith: {
        label: "Se complétera avec (en développement)",
        items: [{ name: "ESTINAD Central", slug: "central" }],
      },
    },
    {
      id: "cat-cloud",
      code: "04",
      title: "Cloud multi-activités",
      sectors: "En développement pour chaque serveur local ESTINAD",
      description:
        "Une couche cloud en développement pour les dirigeants multi-sites : suivi à distance, sauvegardes et vitrine en ligne, en complément de vos serveurs locaux.",
      products: ["central"],
      pairsWith: {
        label: "Se connectera à",
        items: [
          { name: "ESTINAD Retail", slug: "retail" },
          { name: "ESTINAD Restaurant", slug: "restaurant" },
          { name: "ESTINAD Distribution", slug: "distribution" },
        ],
      },
    },
  ],
  closing: {
    eyebrow: "Un socle unique",
    title: "Conçu pour votre métier. Unifié en profondeur.",
    body: "Démarrez avec le produit conçu pour votre comptoir, votre dépôt ou votre café — et ajoutez caisses et appareils au fil de votre croissance.",
    demoCta: "Réserver une démo",
    architectureCta: "Explorer l'architecture",
  },
};

const ar: ProductsCatalogCopy = {
  navLabel: "فئات الأنشطة التجارية",
  categories: [
    {
      id: "cat-retail",
      code: "01",
      title: "التجارة بالتجزئة والمتاجر",
      sectors: "سوبرماركت · مواد غذائية · ملابس · إلكترونيات · خردوات · صيدليات",
      description:
        "بيع سريع على عدة صناديق، واستلام طلبات الموردين، ومخزون قابل للتتبع، كلها على خادم واحد في متجرك.",
      products: ["retail"],
      pairsWith: {
        label: "سيتكامل مع (قيد التطوير)",
        items: [{ name: "ESTINAD Central", slug: "central" }],
      },
    },
    {
      id: "cat-hospitality",
      code: "02",
      title: "المطاعم والمقاهي",
      sectors: "مطاعم الخدمة السريعة · مقاهي · وجبات سريعة · مخابز",
      description:
        "استقبال سريع للطلبات في أوقات الذروة، وتذاكر مطبخ حرارية، وقوائم QR رقمية بهوية مطعمك.",
      products: ["restaurant", "menu"],
    },
    {
      id: "cat-distribution",
      code: "03",
      title: "التوزيع والبيع بالجملة",
      sectors: "مستودعات الجملة · فرق البيع الميداني بالشاحنات",
      description:
        "إدارة المستودع، وفوترة تسلسلية نظامية، ومبيعات شاحنات دون إنترنت بمطابقة دقيقة إلى آخر دينار.",
      products: ["distribution"],
      companionBadge: "+ ESTINAD Van · تطبيق أندرويد ميداني دون اتصال",
      pairsWith: {
        label: "سيتكامل مع (قيد التطوير)",
        items: [{ name: "ESTINAD Central", slug: "central" }],
      },
    },
    {
      id: "cat-cloud",
      code: "04",
      title: "السحابة لجميع الأنشطة",
      sectors: "قيد التطوير لكل خادم محلي من استناد",
      description:
        "طبقة سحابية قيد التطوير لأصحاب الأنشطة متعددة الفروع: متابعة عن بُعد، ونسخ احتياطي، ومتجر إلكتروني، إلى جانب خوادمك المحلية.",
      products: ["central"],
      pairsWith: {
        label: "سيرتبط مع",
        items: [
          { name: "ESTINAD Retail", slug: "retail" },
          { name: "ESTINAD Restaurant", slug: "restaurant" },
          { name: "ESTINAD Distribution", slug: "distribution" },
        ],
      },
    },
  ],
  closing: {
    eyebrow: "أساس واحد",
    title: "مصمم لقطاعك. وموحّد من الجذور.",
    body: "ابدأ بالمنتج المصمم لمتجرك أو مطعمك أو مستودعك — وأضف الصناديق والأجهزة كلما نما نشاطك.",
    demoCta: "احجز عرضًا مباشرًا",
    architectureCta: "استكشف الهندسة",
  },
};

export const productsCatalog: Record<Locale, ProductsCatalogCopy> = { en, fr, ar };
