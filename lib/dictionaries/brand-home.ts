import type { Locale, ProductSlug } from "@/lib/i18n-config";

type Pillar = {
  code: string;
  label: string;
  title: string;
  body: string;
};

type ProductRow = {
  slug: ProductSlug;
  tier: "onsite" | "connected";
  category: string;
  name: string;
  summary: string;
  accent: string;
};

type ProductTierHeader = {
  code: string;
  title: string;
  subtitle: string;
};

export type BrandHomeCopy = {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    signoff: string;
    markLabel: string;
  };
  foundation: {
    eyebrow: string;
    title: string;
    architectureLink: string;
    pillars: Pillar[];
    links: { label: string; href: string }[];
  };
  vision: {
    eyebrow: string;
    title: string;
    body: string;
    closing: string;
    manifestoCta: string;
  };
  products: {
    eyebrow: string;
    title: string;
    allCta: string;
    demoCta: string;
    tiers: {
      onsite: ProductTierHeader;
      connected: ProductTierHeader;
    };
    items: ProductRow[];
  };
};

const en: BrandHomeCopy = {
  hero: {
    eyebrow: "ESTINAD — Building the next era of operational software.",
    title: "Building the next era of operational software.",
    subtitle:
      "Thoughtfully engineered foundations businesses rely on every day — clear, fast, and dependable in the real world.",
    primary: "Explore our products",
    secondary: "Read the manifesto",
    signoff: "Global standards. Algerian craftsmanship. Software you can rely on.",
    markLabel: "The ESTINAD mark",
  },
  foundation: {
    eyebrow: "Value · Capacity · Quality",
    title: "Engineered as a foundation. Built to endure.",
    architectureLink: "Architecture",
    pillars: [
      {
        code: "01",
        label: "Value",
        title: "Clarity without fragility",
        body: "Focused software installed on your own hardware — fast, legible, and dependable at every counter.",
      },
      {
        code: "02",
        label: "Capacity",
        title: "One modular engineering core",
        body: "Store servers, counter tills, tablets and van apps built on one shared, tested engineering core.",
      },
      {
        code: "03",
        label: "Quality",
        title: "Verified craft in three languages",
        body: "Native Arabic (RTL), French, and English parity with calm precision interfaces and real-host reliability testing.",
      },
    ],
    links: [
      { label: "Explore architecture", href: "/architecture" },
      { label: "Enterprise extensions", href: "/enterprise" },
      { label: "Partner network", href: "/partners" },
    ],
  },
  vision: {
    eyebrow: "Vision",
    title: "World-class software engineering, starting from Algeria and looking beyond its borders.",
    body: "Artificial intelligence, connected systems, and modern engineering are raising expectations for clarity, reliability, and simplicity. Great software is not a collection of features — it is a foundation businesses depend on every day.",
    closing: "ESTINAD — Building the next era of operational software.",
    manifestoCta: "Read the Brand Manifesto",
  },
  products: {
    eyebrow: "Our Products",
    title: "Focused products built on ESTINAD.",
    allCta: "View all products",
    demoCta: "Book a demo",
    tiers: {
      onsite: {
        code: "01",
        title: "On-Site Operations",
        subtitle: "Software installed on your own hardware, built for one sector.",
      },
      connected: {
        code: "02",
        title: "Connected Cloud & Customer Surfaces",
        subtitle: "Digital menus today. Cloud visibility and backups are in development.",
      },
    },
    items: [
      {
        slug: "retail",
        tier: "onsite",
        category: "Retail & Shops",
        name: "ESTINAD Retail",
        summary: "Fast checkout on several tills, counted shift closes with X and Z reports, and traceable stock for staffed shops.",
        accent: "#4353b8",
      },
      {
        slug: "restaurant",
        tier: "onsite",
        category: "Restaurants & Cafés",
        name: "ESTINAD Restaurant",
        summary: "Fast rush-hour counter ordering, thermal kitchen tickets, and cash control at every shift.",
        accent: "#b85134",
      },
      {
        slug: "distribution",
        tier: "onsite",
        category: "Wholesale & Vans",
        name: "ESTINAD Distribution",
        summary: "Depot back office and offline Android van-sales app reconciled to the dinar.",
        accent: "#1e6b5e",
      },
      {
        slug: "central",
        tier: "connected",
        category: "Cross-Business Cloud",
        name: "ESTINAD Central",
        summary: "Remote owner visibility, encrypted cloud backups, and synced online storefronts.",
        accent: "#3e5066",
      },
      {
        slug: "menu",
        tier: "connected",
        category: "Restaurants & Cafés",
        name: "ESTINAD Menu",
        summary: "Merchant-branded digital QR menus connected cleanly to the ESTINAD ecosystem.",
        accent: "#ededed",
      },
    ],
  },
};

const fr: BrandHomeCopy = {
  hero: {
    eyebrow: "ESTINAD — Construire la nouvelle génération de logiciels opérationnels.",
    title: "Construire la nouvelle génération de logiciels opérationnels.",
    subtitle:
      "Des fondations logicielles conçues avec rigueur, sur lesquelles les entreprises s'appuient au quotidien — claires, rapides et fiables sur le terrain.",
    primary: "Découvrez nos produits",
    secondary: "Lire le manifeste",
    signoff: "Des standards internationaux. Un savoir-faire algérien. Des logiciels sur lesquels vous pouvez compter.",
    markLabel: "Le symbole ESTINAD",
  },
  foundation: {
    eyebrow: "Valeur · Capacité · Qualité",
    title: "Conçus comme un socle. Bâtis pour durer.",
    architectureLink: "Architecture",
    pillars: [
      {
        code: "01",
        label: "Valeur",
        title: "La clarté sans fragilité",
        body: "Des logiciels ciblés installés sur vos propres machines — rapides, lisibles et fiables à chaque caisse.",
      },
      {
        code: "02",
        label: "Capacité",
        title: "Un socle d'ingénierie modulaire",
        body: "Serveurs de magasin, caisses, tablettes et applications de tournée bâtis sur un même socle technique éprouvé.",
      },
      {
        code: "03",
        label: "Qualité",
        title: "Exigence vérifiée en trois langues",
        body: "Arabe (RTL), français et anglais traités à égalité parfaite, avec un design sobre et des tests sur serveurs réels.",
      },
    ],
    links: [
      { label: "Explorer l'architecture", href: "/architecture" },
      { label: "Extensions Entreprise", href: "/enterprise" },
      { label: "Réseau partenaires", href: "/partners" },
    ],
  },
  vision: {
    eyebrow: "Vision",
    title: "L'excellence de l'ingénierie logicielle, en partant de l'Algérie pour rayonner au-delà.",
    body: "L'intelligence artificielle, les systèmes connectés et les nouvelles pratiques d'ingénierie élèvent les exigences de clarté, de fiabilité et de simplicité. Un grand logiciel n'est pas une pile de fonctions — c'est un socle sur lequel une entreprise s'appuie chaque jour.",
    closing: "ESTINAD — Construire la nouvelle génération de logiciels opérationnels.",
    manifestoCta: "Lire le manifeste",
  },
  products: {
    eyebrow: "Nos produits",
    title: "Des produits ciblés bâtis sur ESTINAD.",
    allCta: "Voir tous les produits",
    demoCta: "Réserver une démo",
    tiers: {
      onsite: {
        code: "01",
        title: "Opérations sur site",
        subtitle: "Des logiciels installés sur votre matériel, conçus pour un métier précis.",
      },
      connected: {
        code: "02",
        title: "Cloud connecté & surfaces clients",
        subtitle: "Menus numériques dès aujourd'hui. Le suivi et les sauvegardes dans le cloud sont en développement.",
      },
    },
    items: [
      {
        slug: "retail",
        tier: "onsite",
        category: "Commerce de détail",
        name: "ESTINAD Retail",
        summary: "Encaissement rapide sur plusieurs caisses, clôtures comptées avec rapports X et Z, et stock traçable pour magasins.",
        accent: "#4353b8",
      },
      {
        slug: "restaurant",
        tier: "onsite",
        category: "Restauration & Cafés",
        name: "ESTINAD Restaurant",
        summary: "Prise de commande rapide au comptoir, tickets cuisine thermiques et contrôle de caisse à chaque session.",
        accent: "#b85134",
      },
      {
        slug: "distribution",
        tier: "onsite",
        category: "Distribution & Camions",
        name: "ESTINAD Distribution",
        summary: "Gestion de dépôt et vente en tournée Android hors ligne, rapprochées au dinar près.",
        accent: "#1e6b5e",
      },
      {
        slug: "central",
        tier: "connected",
        category: "Cloud multi-activités",
        name: "ESTINAD Central",
        summary: "Suivi dirigeant à distance, sauvegardes cloud chiffrées et boutique synchronisée.",
        accent: "#3e5066",
      },
      {
        slug: "menu",
        tier: "connected",
        category: "Restauration & Cafés",
        name: "ESTINAD Menu",
        summary: "Menus QR numériques aux couleurs de l'établissement, reliés à l'écosystème ESTINAD.",
        accent: "#ededed",
      },
    ],
  },
};

const ar: BrandHomeCopy = {
  hero: {
    eyebrow: "ESTINAD — نبني الجيل القادم من البرمجيات التشغيلية.",
    title: "نبني الجيل القادم من البرمجيات التشغيلية.",
    subtitle:
      "أسس برمجية مصممة بهندسة متقنة، تعتمد عليها الشركات في أعمالها اليومية — واضحة، سريعة، وموثوقة في واقع العمل.",
    primary: "استكشف منتجاتنا",
    secondary: "اقرأ بيان العلامة",
    signoff: "معايير عالمية. صناعة جزائرية. برمجيات يُعتمد عليها.",
    markLabel: "شعار استناد",
  },
  foundation: {
    eyebrow: "القيمة · القدرة · الجودة",
    title: "هندسة راسخة. وبناء يدوم.",
    architectureLink: "الهندسة المعمارية",
    pillars: [
      {
        code: "01",
        label: "القيمة",
        title: "وضوح دون هشاشة",
        body: "برمجيات متخصصة تعمل على أجهزتك المحلية، تتميز بالسرعة والوضوح والموثوقية عند كل صندوق.",
      },
      {
        code: "02",
        label: "القدرة",
        title: "نواة هندسية واحدة، متعددة الوحدات",
        body: "خوادم المتاجر وصناديق البيع والأجهزة اللوحية وتطبيقات التوزيع، مبنية كلها على نواة هندسية واحدة مختبَرة.",
      },
      {
        code: "03",
        label: "الجودة",
        title: "هندسة متقنة، موثوقة بثلاث لغات",
        body: "تجربة متكاملة بالعربية (مع دعم اتجاه الكتابة من اليمين إلى اليسار RTL)، والفرنسية، والإنجليزية، مع واجهات دقيقة وهادئة، واختبارات موثوقية تُجرى على بيئات تشغيل حقيقية.",
      },
    ],
    links: [
      { label: "استكشف الهندسة", href: "/architecture" },
      { label: "امتدادات للمؤسسات", href: "/enterprise" },
      { label: "شبكة الشركاء", href: "/partners" },
    ],
  },
  vision: {
    eyebrow: "رؤيتنا",
    title: "هندسة برمجيات بمعايير عالمية، ننطلق بها من الجزائر ونتطلع إلى آفاق تتجاوز حدودها.",
    body: "يعيد الذكاء الاصطناعي والأنظمة المترابطة وممارسات الهندسة الحديثة تشكيل توقعات الشركات، ويرفع سقف متطلباتها من حيث الوضوح والموثوقية والبساطة.\n\nنؤمن بأن البرمجيات المتميزة ليست مجرد مجموعة من الخصائص والوظائف، بل هي أساس تقني متين تعتمد عليه الشركات في أعمالها اليومية، وتبني عليه نموها وتطورها بثقة.",
    closing: "ESTINAD — نبني الجيل القادم من البرمجيات التشغيلية.",
    manifestoCta: "اقرأ بيان العلامة",
  },
  products: {
    eyebrow: "منتجاتنا",
    title: "منتجات متخصصة، مبنية على منظومة ESTINAD.",
    allCta: "عرض جميع المنتجات",
    demoCta: "احجز عرضًا مباشرًا",
    tiers: {
      onsite: {
        code: "01",
        title: "التشغيل المحلي",
        subtitle: "برمجيات تشغيلية تُثبّت على أجهزتك المحلية، ومصممة خصيصاً لتلبية احتياجات كل قطاع.",
      },
      connected: {
        code: "02",
        title: "الخدمات السحابية والواجهات الرقمية المترابطة",
        subtitle: "القوائم الرقمية متاحة اليوم، أما المتابعة والنسخ الاحتياطي عبر السحابة فقيد التطوير.",
      },
    },
    items: [
      {
        slug: "retail",
        tier: "onsite",
        category: "التجزئة والمحلات التجارية",
        name: "ESTINAD Retail",
        summary: "بيع سريع على عدة صناديق، وإغلاق فترات عمل بعدّ النقد وتقارير X وZ، وتتبع دقيق لحركة المخزون في المحلات التي يديرها الموظفون.",
        accent: "#4353b8",
      },
      {
        slug: "restaurant",
        tier: "onsite",
        category: "المطاعم والمقاهي",
        name: "ESTINAD Restaurant",
        summary: "إدارة سريعة للطلبات خلال ساعات الذروة، وإرسال تذاكر الطلبات إلى المطابخ عبر الطابعات الحرارية، والتحكم في النقد عند كل فترة عمل.",
        accent: "#b85134",
      },
      {
        slug: "distribution",
        tier: "onsite",
        category: "تجارة الجملة وشاحنات التوزيع",
        name: "ESTINAD Distribution",
        summary: "نظام لإدارة العمليات الخلفية للمستودعات، وتطبيق Android للمبيعات والتوزيع الميداني يعمل دون اتصال، مع تسوية دقيقة لجميع العمليات حتى مستوى الدينار.",
        accent: "#1e6b5e",
      },
      {
        slug: "central",
        tier: "connected",
        category: "إدارة سحابية متعددة الأنشطة",
        name: "ESTINAD Central",
        summary: "متابعة أصحاب الأعمال لعملياتهم عن بُعد، ونسخ احتياطي سحابي مشفّر، وإدارة واجهات المتاجر الإلكترونية المتزامنة مع منظومة ESTINAD.",
        accent: "#3e5066",
      },
      {
        slug: "menu",
        tier: "connected",
        category: "المطاعم والمقاهي",
        name: "ESTINAD Menu",
        summary: "قوائم رقمية عبر QR تحمل هوية المطعم التجارية، ومتكاملة بسلاسة مع منظومة ESTINAD.",
        accent: "#ededed",
      },
    ],
  },
};

export const brandHome: Record<Locale, BrandHomeCopy> = { en, fr, ar };
