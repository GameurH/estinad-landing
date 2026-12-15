import type { Locale } from "@/lib/i18n-config";

export type SiteV3Copy = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    products: string;
    architecture: string;
    hardware: string;
    partners: string;
    enterprise: string;
    company: string;
    bookDemo: string;
    startTrial: string;
    pricing: string;
    productsIntro: string;
    productsAll: string;
    drawerDesc: {
      architecture: string;
      hardware: string;
      partners: string;
      enterprise: string;
    };
    trustLine: string;
  };
  footer: {
    tagline: string;
    builtLine: string;
    cols: {
      products: string;
      platform: string;
      company: string;
    };
    platformLinks: { label: string; href: string }[];
    companyLinks: { label: string; href: string }[];
    rights: string;
  };
  home: {
    hero: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      titleTail: string;
      sub: string;
      ctaPrimary: string;
      ctaSecondary: string;
      signals: [string, string, string];
    };
    ladder: {
      eyebrow: string;
      title: string;
      intro: string;
      phases: {
        step: string;
        badge: string;
        title: string;
        body: string;
      }[];
    };
    products: {
      eyebrow: string;
      title: string;
      body: string;
      cta: string;
    };
    pillars: {
      eyebrow: string;
      title: string;
      body: string;
      items: { title: string; body: string }[];
      architectureCta: string;
    };
    flagship: {
      eyebrow: string;
      title: string;
      body: string;
      notes: string[];
      primaryCta: string;
      secondaryCta: string;
    };
    tracks: {
      eyebrow: string;
      title: string;
      resellers: {
        badge: string;
        title: string;
        body: string;
        cta: string;
      };
      enterprise: {
        badge: string;
        title: string;
        body: string;
        cta: string;
      };
    };
    finalCta: {
      eyebrow: string;
      title: string;
      body: string;
      primary: string;
      secondary: string;
    };
  };
  trial: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    includedTitle: string;
    included: string[];
    reqsTitle: string;
    reqs: string[];
    handoffNote: string;
    form: {
      shop: string;
      shopPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      businessType: string;
      businessTypes: string[];
      counters: string;
      counterOptions: string[];
      wilaya: string;
      wilayaPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      submit: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      whatsappCta: string;
      whatsappPrefix: string;
      privacyNote: string;
      privacyLink: string;
    };
  };
  retailPricing: {
    eyebrow: string;
    title: string;
    body: string;
    licenceLabel: string;
    licenceTitle: string;
    licenceSub: string;
    licencePoints: string[];
    planLabel: string;
    planTitle: string;
    planSub: string;
    planPoints: string[];
    lapseTitle: string;
    lapseBody: string;
    pilotBadge: string;
    pilotNote: string;
    ctaTrial: string;
    ctaQuote: string;
    detailsLink: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  architecture: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    diagramEyebrow: string;
    diagramTitle: string;
    diagramIntro: string;
    nodes: {
      counter: { title: string; items: string[] };
      host: { title: string; items: string[] };
      cloud: { title: string; items: string[] };
    };
    arrows: { lan: string; relay: string };
    invariantsEyebrow: string;
    invariantsTitle: string;
    invariantsIntro: string;
    invariants: { title: string; body: string }[];
    securityEyebrow: string;
    securityTitle: string;
    securityPoints: string[];
    ctaTitle: string;
    ctaBody: string;
  };
  enterprise: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    boundaryTitle: string;
    boundaryBody: string;
    whatTitle: string;
    whatItems: { title: string; body: string }[];
    notTitle: string;
    notItems: string[];
    formEyebrow: string;
    formTitle: string;
    formIntro: string;
    asideTitle: string;
    aside: string[];
    form: {
      name: string;
      company: string;
      phone: string;
      email: string;
      scope: string;
      scopes: string[];
      sites: string;
      wilaya: string;
      currentTools: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      privacyNote: string;
      privacyLink: string;
    };
  };
  hardware: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    policyNote: string;
    primaryCta: string;
    secondaryCta: string;
    navLinks: { label: string; href: string }[];
    kitsEyebrow: string;
    kitsTitle: string;
    kits: {
      badge: string;
      title: string;
      audience: string;
      specs: string[];
      cta: string;
      href: string;
    }[];
    rulesEyebrow: string;
    rulesTitle: string;
    rules: { title: string; body: string }[];
  };
  partners: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    economicsEyebrow: string;
    economicsTitle: string;
    economics: { title: string; body: string }[];
    whoEyebrow: string;
    whoTitle: string;
    whoPoints: string[];
    formEyebrow: string;
    formTitle: string;
    formIntro: string;
    asideTitle: string;
    aside: string[];
    form: {
      name: string;
      company: string;
      phone: string;
      email: string;
      partnerType: string;
      types: string[];
      territory: string;
      segment: string;
      message: string;
      submit: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      privacyNote: string;
      privacyLink: string;
    };
  };
  company: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    manifesto: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      closing: string;
      signoff: string;
    };
    meaningEyebrow: string;
    meaningTitle: string;
    meaningBody: string;
    principles: { title: string; body: string }[];
    contactEyebrow: string;
    contactTitle: string;
    contactIntro: string;
    directTitle: string;
    direct: { label: string; value: string; href?: string }[];
    form: {
      name: string;
      company: string;
      phone: string;
      email: string;
      reason: string;
      reasons: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      privacyNote: string;
      privacyLink: string;
    };
  };
  demo: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    asideTitle: string;
    aside: string[];
    preferTitle: string;
    preferBody: string;
    email: string;
    form: {
      name: string;
      company: string;
      phone: string;
      email: string;
      product: string;
      products: string[];
      wilaya: string;
      branches: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      whatsappCta: string;
      whatsappPrefix: string;
      privacyNote: string;
      privacyLink: string;
    };
  };
};

export const siteV3: Record<Locale, SiteV3Copy> = {
  en: {
    meta: {
      title: "ESTINAD — Building the next era of operational software",
      description:
        "Thoughtfully engineered operational software built as a durable foundation for daily business operations — starting from Algeria and looking beyond its borders.",
      ogTitle: "ESTINAD — Building the next era of operational software",
      ogDescription:
        "Global standards. Algerian craftsmanship. Software you can rely on.",
    },
    nav: {
      products: "Products",
      architecture: "Architecture",
      hardware: "Hardware",
      partners: "Partners",
      enterprise: "Enterprise",
      company: "Company",
      bookDemo: "Book a demo",
      startTrial: "Start 14-day trial",
      pricing: "Pricing",
      productsIntro:
        "One shared on-site architecture across Retail, Restaurant, Distribution + Van, and Central.",
      productsAll: "View all products →",
      drawerDesc: {
        architecture: "On-site host, command kernel & security",
        hardware: "Bench-tested PC, printer & scanner setups",
        partners: "58-wilaya reseller & hardware partner program",
        enterprise: "Multi-site rollouts & platform integrations",
      },
      trustLine: "Installed on your PC · 100% offline counter · Engineered in Algeria",
    },
    footer: {
      tagline:
        "Global-standard commerce software, engineered for real-world operations—installed on your own hardware, exact to the dinar, and ready for the cloud.",
      builtLine: "Built in Algeria for real-world commerce across MENA and Francophone markets.",
      cols: {
        products: "Products",
        platform: "Platform & Channel",
        company: "Company",
      },
      platformLinks: [
        { label: "Architecture & Security", href: "/architecture" },
        { label: "Tested Reference Hardware", href: "/hardware" },
        { label: "Reseller Partners", href: "/partners" },
        { label: "Enterprise & Integrations", href: "/enterprise" },
      ],
      companyLinks: [
        { label: "About & Contact", href: "/company" },
        { label: "Brand Manifesto", href: "/company#manifesto" },
        { label: "Retail Pricing", href: "/products/retail/pricing" },
        { label: "Start 14-day Retail Trial", href: "/products/retail/trial" },
        { label: "Book a Demo", href: "/demo" },
      ],
      rights: "All rights reserved.",
    },
    home: {
      hero: {
        eyebrow: "Product-Led Commerce Infrastructure",
        titleLine1: "Global-standard commerce software,",
        titleLine2: "engineered for real-world operations.",
        titleTail: "Unstoppable offline. Exact to the dinar.",
        sub: "Installed on your own hardware so your counter never stops when internet drops—with host-enforced cash and stock control, and an optional path to cloud visibility and online sales.",
        ctaPrimary: "Start 14-day Retail trial",
        ctaSecondary: "Explore products",
        signals: [
          "100% offline on your own PC",
          "Host-enforced cash & stock ledger",
          "Arabic · French · English native",
        ],
      },
      ladder: {
        eyebrow: "One Architectural Spine",
        title: "Start on your own hardware. Extend to the cloud when ready.",
        intro:
          "Every ESTINAD product keeps operational authority inside your business. Cloud services add visibility, protection, and online sales without ever blocking a counter.",
        phases: [
          {
            step: "01",
            badge: "Foundation",
            title: "On-Site Operations",
            body: "Your PC runs the shop, kitchen, or depot host 100% offline. Sales, returns, shifts, and stock are validated and recorded locally.",
          },
          {
            step: "02",
            badge: "Companion",
            title: "Remote Visibility & Hybrid Sales",
            body: "One-way event sync feeds ESTINAD Central for owner phone visibility, encrypted cloud backups (in rollout), and counter-synced storefronts.",
          },
          {
            step: "03",
            badge: "Horizon",
            title: "Cloud Commerce Platform",
            body: "Expand into online commerce and regional scale on the same modular data model—without replatforming your physical operations.",
          },
        ],
      },
      products: {
        eyebrow: "Product Suite",
        title: "Focused products built on one modular core.",
        body: "Each vertical ships as its own dedicated application—never a cluttered pile of feature flags—powered by the same transactional kernel and design system.",
        cta: "Compare all products",
      },
      pillars: {
        eyebrow: "Why ESTINAD",
        title: "Engineered to stop leaks, not just print receipts.",
        body: "Commodity POS tools lose cash at shift close and collapse on weak connections. ESTINAD enforces strict operational invariants on your own server.",
        items: [
          {
            title: "Zero-Downtime Local Host",
            body: "Every shop or depot runs its own local server. Unplug the internet cable and checkout, barcode scanning, and receipt printing continue untouched.",
          },
          {
            title: "Transactional Command Kernel",
            body: "Prices, discounts, returns, shift closes, and stock adjustments pass through one validated server kernel—eliminating silent edits and phantom stock.",
          },
          {
            title: "PIN, Roles & Shift Close",
            body: "Cashiers operate under explicit permissions. Sensitive discounts and returns require a manager override, and each shift closes by comparing counted cash with the expected amount.",
          },
          {
            title: "One-Way Cloud Relay",
            body: "Checkout never waits on a remote server. Committed local events relay asynchronously to ESTINAD Central whenever internet is available.",
          },
        ],
        architectureCta: "Read the full architecture →",
      },
      flagship: {
        eyebrow: "Available Now · Flagship",
        title: "Zero-leak control for staffed retail shops.",
        body: "Built for supérettes, cosmetics, clothing, and multi-SKU shops with 2+ staff where the owner is not behind the register all day.",
        notes: [
          "Cash counted at shift close against the expected amount, with X and Z reports",
          "Every stock number traced back to a purchase order, receipt, sale, or count",
          "14-day full trial on your own Windows PC with guided first-hour setup",
        ],
        primaryCta: "Explore ESTINAD Retail",
        secondaryCta: "Start 14-day trial",
      },
      tracks: {
        eyebrow: "Scale With ESTINAD",
        title: "Built for resellers and complex operations.",
        resellers: {
          badge: "58-Wilaya Partner Channel",
          title: "IT & POS hardware resellers",
          body: "Keep 100% of your hardware and installation revenue, earn strong upfront software margins plus annual renewal commissions, and manage client licences in ESTINAD Control.",
          cta: "Join the partner program →",
        },
        enterprise: {
          badge: "Enterprise Extensions",
          title: "Multi-site & wholesale integrations",
          body: "Running multi-site retail or wholesale operations with specific ERP, accounting, or migration needs? Our engineering team delivers fixed-scope integrations built directly on the ESTINAD core.",
          cta: "Explore enterprise engineering →",
        },
      },
      finalCta: {
        eyebrow: "Start With Proof",
        title: "Test ESTINAD on your own counter.",
        body: "Install ESTINAD Retail on your Windows PC for 14 days—full product, no card, remote first-hour setup in Arabic or French.",
        primary: "Start 14-day trial",
        secondary: "Book a demo",
      },
    },
    trial: {
      metaTitle: "Start 14-Day Trial · ESTINAD Retail",
      metaDescription:
        "Request your 14-day full ESTINAD Retail trial on your own Windows PC. No card, no email required—download link sent on WhatsApp the same working day.",
      eyebrow: "ESTINAD Retail · 14-Day Trial",
      title: "Test zero-leak control on your own PC.",
      intro:
        "Full product for 14 days, with no bank card and no email required. Submit your shop details and we send the installer link on WhatsApp the same working day—with an optional 1-hour guided setup call.",
      includedTitle: "What your 14-day trial includes",
      included: [
        "Full ESTINAD Retail desktop app and local shop server",
        "Barcode scanning, thermal receipt printing, cash shifts, and stock ledger",
        "PIN roles, manager overrides, and shift-close Z reports",
        "Optional 30–60 min remote first-hour setup in Arabic or French",
      ],
      reqsTitle: "Minimum hardware",
      reqs: [
        "Windows 10 or Windows 11 PC (4 GB RAM minimum, 8 GB recommended)",
        "Works immediately without accessories—connect your USB scanner, 80 mm printer, and drawer whenever ready",
        "Internet needed once to start the trial; daily selling runs on your own PC",
      ],
      handoffNote:
        "Need hardware or an on-site install? Mention it after submitting—we connect you with our reference kit or local setup option.",
      form: {
        shop: "Shop name",
        shopPlaceholder: "e.g. Supérette El Baraka",
        phone: "WhatsApp phone number",
        phonePlaceholder: "05 / 06 / 07 …",
        businessType: "Shop category",
        businessTypes: [
          "Supérette / Grocery",
          "Cosmetics & Parapharmacy",
          "Clothing & Footwear",
          "Electronics & Accessories",
          "Hardware / Home Goods",
          "Other multi-SKU retail",
        ],
        counters: "Number of counters",
        counterOptions: ["1 counter", "2–3 counters", "4+ counters"],
        wilaya: "City / Wilaya",
        wilayaPlaceholder: "e.g. Algiers, Oran, Sétif…",
        email: "Email (optional)",
        emailPlaceholder: "Optional",
        submit: "Request 14-day trial link",
        sending: "Sending request…",
        sentTitle: "Trial request received.",
        sentBody:
          "We will send your ESTINAD Retail download link and first-hour setup offer on WhatsApp the same working day (Sunday–Thursday).",
        whatsappCta: "Open WhatsApp with my reference →",
        whatsappPrefix: "Hello ESTINAD, I requested the 14-day ESTINAD Retail trial",
        privacyNote: "Your details are used only to deliver the installer and support your trial",
        privacyLink: "Privacy policy",
      },
    },
    retailPricing: {
      eyebrow: "ESTINAD Retail · Commercial Model",
      title: "One licence for your shop. A yearly plan to keep it running.",
      body: "Built for how Algerian shops buy software: an upfront licence for your shop server and counters, and a yearly plan that keeps the software licensed, updated and supported.",
      licenceLabel: "01 · One-Off Software Licence",
      licenceTitle: "Your shop, set up",
      licenceSub: "Per shop host + per extra counter",
      licencePoints: [
        "Installed on your own Windows PC—your counter and database stay in your shop",
        "Your sales and stock data stay on your PC",
        "Remote first-hour setup and staff walkthrough in Arabic or French",
        "Zero hardware lock-in: use your existing PC, scanner, and 80 mm printer",
      ],
      planLabel: "02 · Yearly Plan",
      planTitle: "Licence, updates and support",
      planSub: "Annual renewal after Year 1",
      planPoints: [
        "Software updates and fixes",
        "WhatsApp and phone support (Sunday–Thursday, 9:00–17:00, AR & FR)",
        "Scheduled local backups, checked before every restore",
        "Licence renewal for your shop server and counters",
      ],
      lapseTitle: "Fair warning before anything stops.",
      lapseBody:
        "The software warns you before your plan ends, then gives you a grace period. A sale already started always finishes, and your data stays on your PC.",
      pilotBadge: "H1 Pilot Offer",
      pilotNote:
        "Final DA price bands are being confirmed with our first staffed-shop pilots. Founding pilot shops (2+ staff, 1–3 counters) receive preferential Year-1 pilot terms in exchange for direct feedback.",
      ctaTrial: "Start 14-day trial",
      ctaQuote: "Request pilot pricing",
      detailsLink: "See full pricing structure & FAQ →",
      faqTitle: "Pricing & licensing questions",
      faqs: [
        {
          q: "Why an upfront licence plus a yearly plan?",
          a: "The licence sets up your shop: the server and each counter. The yearly plan keeps it licensed and pays for the work that continues after installation: software updates, fixes, and support by WhatsApp and phone.",
        },
        {
          q: "What happens if I don't renew the yearly plan?",
          a: "The software warns you before the end date, then gives you a grace period. A sale already started always finishes. After the grace period, the counter is locked until you renew. Your data stays on your PC the whole time.",
        },
        {
          q: "How do I pay and receive my licence?",
          a: "During H1 pilots, payment is by bank transfer, cash, or cheque upon activation. Your device-bound licence key is issued in ESTINAD Control the same working day—or through a certified local reseller.",
        },
        {
          q: "Do I have to buy hardware from ESTINAD?",
          a: "No. ESTINAD is 100% software. Use your existing Windows 10/11 PC, USB scanner, and 80 mm thermal printer, or ask us to connect you with a bench-tested reference kit through a local partner.",
        },
      ],
    },
    architecture: {
      metaTitle: "Architecture & Security · ESTINAD",
      metaDescription:
        "How ESTINAD engineers store software: one server in your store, a transactional command kernel, and a PIN and role audit trail.",
      eyebrow: "Engineering & Security",
      title: "One server in your store. Every action checked and recorded.",
      intro:
        "Most shop software lets each till act on its own and leaves no record of who changed what. ESTINAD runs every till and device through one hardened server in your store, which checks each action and records it.",
      primaryCta: "Start 14-day Retail trial",
      secondaryCta: "Explore products",
      diagramEyebrow: "System Topology",
      diagramTitle: "One writer per fact. Every till goes through it.",
      diagramIntro:
        "Your store server is the single authority for every till, tablet and van. Each sale, return and count is checked and recorded there once, and every connected device sees the result.",
      nodes: {
        counter: {
          title: "Counters, Kitchen & Vans",
          items: [
            "Windows counters (LAN) & Android vans",
            "PIN login & role-gated actions",
            "USB/LAN thermal printing & barcode scan",
          ],
        },
        host: {
          title: "On-Site Business Host (Your PC)",
          items: [
            "Dedicated local database & file store",
            "Transactional Command Kernel (/api/cmd/submit)",
            "Idempotent writes, shift ledger & audit log",
          ],
        },
        cloud: {
          title: "Manager & Stock Devices",
          items: [
            "Phones and tablets paired on the shop network",
            "Live dashboard and stock as sales are recorded",
            "Roles decide what each person sees",
          ],
        },
      },
      arrows: {
        lan: "Shop network (LAN)",
        relay: "Live updates on the shop network",
      },
      invariantsEyebrow: "Architectural Guarantees",
      invariantsTitle: "Five engineering invariants enforced in code.",
      invariantsIntro:
        "These are not slide-deck promises—they are structural rules enforced across every ESTINAD commerce application.",
      invariants: [
        {
          title: "1. Transactional Command Kernel",
          body: "Protected mutations (sales, returns, stock receipts, shift closes, user changes) execute inside one atomic host transaction alongside their audit row and outbox event.",
        },
        {
          title: "2. Idempotent Command Retries",
          body: "Every command carries a deterministic ID and payload hash. A flaky Wi-Fi link or double-click replays the exact durable outcome—never double-charging or double-deducting stock.",
        },
        {
          title: "3. Strict Product & Data Isolation",
          body: "Retail, Restaurant, and Distribution compose shared core modules while keeping dedicated app binaries, reserved local ports, and isolated databases.",
        },
        {
          title: "4. Non-Blocking Offline Licensing",
          body: "Signed licence entitlements are verified locally on the host. A temporary outage or plan lapse never interrupts an active counter shift.",
        },
        {
          title: "5. Modular Regional Adapters",
          body: "Tax rules, currency formatting, and payment rails sit behind modular adapters—built deeply for Algeria first and structured cleanly for MENA and Francophone expansion.",
        },
      ],
      securityEyebrow: "Operational Control",
      securityTitle: "Designed to stop internal cash and stock leaks.",
      securityPoints: [
        "Every operator signs in with an individual PIN and scoped RBAC role—never a shared admin login",
        "Manager overrides bind cryptographically to the exact action, discount, or return being approved",
        "Shift closes compare the counted cash with the expected amount, and the Z report records any difference",
        "Every stock quantity change links back to a recorded purchase receipt, sale, return, or stock count",
        "Scheduled local database backups run automatically with integrity verification before restore",
      ],
      ctaTitle: "Evaluate the architecture on your own machine.",
      ctaBody:
        "Install ESTINAD Retail for 14 days, add a second till, and verify every claim yourself.",
    },
    enterprise: {
      metaTitle: "Enterprise & Platform Extensions · ESTINAD",
      metaDescription:
        "Fixed-scope rollouts, ERP/accounting integrations, and customer-funded modular extensions built directly on the ESTINAD commerce platform.",
      eyebrow: "Enterprise Engineering",
      title: "Extend the ESTINAD platform for complex operations.",
      intro:
        "ESTINAD is a product-led company—never a custom dev shop. When multi-site retailers or wholesale distributors need integrations or workflows beyond our standard suite, our engineers deliver them cleanly on top of the ESTINAD core.",
      boundaryTitle: "Our product-led engineering rule",
      boundaryBody:
        "We never create fragile one-off client forks that break on the next update. Every enterprise integration or funded module adheres to ESTINAD's modular architecture and receives continuous core upgrades.",
      whatTitle: "What we deliver for enterprise accounts",
      whatItems: [
        {
          title: "Fixed-Scope Rollouts & Data Migration",
          body: "Structured catalog imports, opening stock reconciliation, LAN host architecture, and staged onboarding for multi-counter shops and wholesale depots.",
        },
        {
          title: "Accounting, ERP & Carrier Integrations",
          body: "Clean modular connectors linking your ESTINAD store server to accounting exports, ERP systems, or local delivery carriers.",
        },
        {
          title: "Customer-Funded Core Modules",
          body: "Accelerate a high-priority commerce capability directly on our roadmap—built with full test coverage, clean upgrades, and zero fork debt.",
        },
      ],
      notTitle: "What we intentionally do not sell",
      notItems: [
        "Unrelated bespoke websites, agency marketing projects, or staff augmentation",
        "Private codebase forks that disconnect your business from ESTINAD security and compliance updates",
        "Unscoped hourly consulting without a concrete operational deliverable",
      ],
      formEyebrow: "Scope an Integration",
      formTitle: "Tell us about your operation.",
      formIntro:
        "Share your sites, current tools, and integration goal. We respond within one working day with a clear yes/no fit check and concrete scope.",
      asideTitle: "How enterprise scoping works",
      aside: [
        "1. Architecture fit call (30 min, technical & operational)",
        "2. Written fixed-scope specification with clear deliverables and timeline",
        "3. Delivery directly on top of standard ESTINAD releases—no dead-end forks",
      ],
      form: {
        name: "Full name",
        company: "Company / Group name",
        phone: "Phone / WhatsApp",
        email: "Work email (optional if phone provided)",
        scope: "Primary need",
        scopes: [
          "Multi-site Retail rollout",
          "Wholesale Depot + Van deployment",
          "Accounting / ERP integration",
          "Customer-funded platform module",
          "Data migration & architecture review",
        ],
        sites: "Number of sites or vans",
        wilaya: "Primary Wilaya / Country",
        currentTools: "Current ERP, accounting, or POS software",
        message: "Operational requirements",
        messagePlaceholder: "Describe your workflow, volume, and integration targets…",
        submit: "Request architecture review",
        sending: "Sending request…",
        sentTitle: "Enterprise request logged.",
        sentBody:
          "Our engineering team will review your requirements and reach out within one working day.",
        privacyNote: "Used strictly to evaluate your technical scope",
        privacyLink: "Privacy policy",
      },
    },
    hardware: {
      metaTitle: "Tested Reference Hardware · ESTINAD",
      metaDescription:
        "ESTINAD is 100% software. Use your existing Windows PC, thermal printer, and barcode scanner, or request a bench-tested reference kit through a local partner.",
      eyebrow: "Reference Hardware · Zero Lock-In",
      title: "Use your existing PC, or deploy a tested reference kit.",
      intro:
        "ESTINAD holds zero hardware inventory and never forces proprietary terminals. Run ESTINAD on standard Windows 10/11 PCs and ESC/POS peripherals—or request a turnkey kit and on-site install through our local partner network.",
      policyNote:
        "Honest scope: ESTINAD publishes bench-tested reference configurations, not hardware certifications. Equipment supply and warranty belong to local IT/POS partners.",
      primaryCta: "Check my existing hardware",
      secondaryCta: "Request kit & setup quote",
      navLinks: [
        { label: "Reference Kits", href: "/hardware" },
        { label: "Compatibility Check", href: "/hardware/compatibility" },
        { label: "Kit & Setup Request", href: "/hardware/quote" },
      ],
      kitsEyebrow: "Bench-Tested Reference Setups",
      kitsTitle: "Standard off-the-shelf hardware for every ESTINAD product.",
      kits: [
        {
          badge: "ESTINAD Retail",
          title: "Single-Counter Shop Kit",
          audience: "Supérettes, cosmetics, clothing & multi-SKU retail",
          specs: [
            "Windows 10/11 Mini PC or All-in-One (8 GB RAM, SSD)",
            "80 mm USB/LAN ESC/POS thermal receipt printer",
            "1D/2D USB barcode scanner + RJ11 cash drawer",
          ],
          cta: "Request this setup →",
          href: "/hardware/quote?kit=retail-counter-kit",
        },
        {
          badge: "ESTINAD Retail · Multi-Till",
          title: "Shop Server + Extra Counters",
          audience: "Staffed shops running 2–3 counters on local LAN",
          specs: [
            "Dedicated host PC on wired Ethernet (UPS recommended)",
            "1–2 additional Windows counter stations on the same LAN",
            "Per-counter 80 mm printer, scanner & cash drawer",
          ],
          cta: "Request multi-counter setup →",
          href: "/hardware/quote?kit=multi-site-rollout",
        },
        {
          badge: "ESTINAD Restaurant",
          title: "Counter + Kitchen Ticket Kit",
          audience: "Cafés, fast food, counter-service restaurants & bakeries",
          specs: [
            "Touchscreen Windows 10/11 counter terminal",
            "Front 80 mm receipt printer + LAN kitchen ticket printer",
            "RJ11 cash drawer triggered on cash settlement",
          ],
          cta: "Request restaurant kit →",
          href: "/hardware/quote?kit=restaurant-counter-kit",
        },
        {
          badge: "ESTINAD Distribution + Van",
          title: "Depot Host + Van Sales Kit",
          audience: "Wholesale depots & mobile van-sales fleets",
          specs: [
            "Windows depot back-office PC (wired LAN + backup UPS)",
            "Rugged Android smartphone/tablet per van (ESTINAD Van)",
            "80 mm Bluetooth mobile thermal printer per truck",
          ],
          cta: "Request depot & van kit →",
          href: "/hardware/quote?kit=inventory-kit",
        },
      ],
      rulesEyebrow: "Hardware Principles",
      rulesTitle: "Why we refuse proprietary hardware lock-in.",
      rules: [
        {
          title: "Keep what works",
          body: "Already own a Windows PC, scanner, or thermal printer? Run our quick compatibility check before buying anything new.",
        },
        {
          title: "Replaceable locally",
          body: "Standard USB/LAN ESC/POS printers and HID barcode scanners can be sourced or replaced in any wilaya the same day.",
        },
        {
          title: "Local reseller installation",
          body: "Partner installers handle cabling, printer drivers, and physical setup so your team starts selling cleanly.",
        },
      ],
    },
    partners: {
      metaTitle: "Reseller & Hardware Partners · ESTINAD",
      metaDescription:
        "Partner with ESTINAD across Algeria's 58 wilayas. Keep 100% of hardware and setup revenue, earn strong software margins, and manage client licences in ESTINAD Control.",
      eyebrow: "58-Wilaya Partner Program",
      title: "Sell global-standard commerce software alongside your hardware.",
      intro:
        "ESTINAD stays 100% software so local IT and POS hardware resellers own the physical relationship, hardware supply, and on-site installation across every wilaya.",
      economicsEyebrow: "Partner Economics",
      economicsTitle: "Built to make resellers profitable from Day 1.",
      economics: [
        {
          title: "100% of Hardware & Installation",
          body: "We hold zero hardware inventory. You supply the PCs, printers, scanners, and on-site setup—and keep 100% of that margin.",
        },
        {
          title: "Upfront + Recurring Software Margin",
          body: "Earn immediate wholesale margin on upfront software licences (target 25–35%) plus recurring commission on annual plan renewals.",
        },
        {
          title: "ESTINAD Control Partner Portal",
          body: "Issue trials, activate licences, monitor renewal dates, and support your client base from one clean operational portal.",
        },
        {
          title: "Fewer Support Headaches",
          body: "A store-server architecture with a transactional kernel means fewer emergency calls and happier local clients.",
        },
      ],
      whoEyebrow: "Who We Partner With",
      whoTitle: "Ideal partners across Algeria & MENA",
      whoPoints: [
        "POS hardware vendors selling Mini PCs, thermal printers, cash drawers, and barcode scanners",
        "Regional IT service providers installing and supporting local retail, restaurant, and wholesale clients",
        "System integrators deploying multi-counter retail and wholesale distribution setups",
      ],
      formEyebrow: "Apply to Partner",
      formTitle: "Become an ESTINAD reseller.",
      formIntro:
        "Tell us your wilaya, hardware lineup, and client base. We onboard founding regional partners directly during H1/H2.",
      asideTitle: "What happens next",
      aside: [
        "1. Direct partner call covering product demo, margins, and territory",
        "2. Partner sandbox licence to bench-test on your own hardware",
        "3. Onboarding into ESTINAD Control once your first installations go live",
      ],
      form: {
        name: "Full name",
        company: "Company / Shop name",
        phone: "WhatsApp phone number",
        email: "Email (optional if phone provided)",
        partnerType: "Partner profile",
        types: [
          "POS Hardware Vendor",
          "IT Installer / Maintenance Provider",
          "System Integrator / ERP Consultant",
          "Regional Distributor",
        ],
        territory: "Wilaya(s) / Region covered",
        segment: "Primary client types (Retail, Café/Resto, Wholesale…)",
        message: "Tell us about your current volume and hardware catalog",
        submit: "Submit partner application",
        sending: "Submitting…",
        sentTitle: "Partner application received.",
        sentBody:
          "We will review your profile and contact you on WhatsApp or email within two working days.",
        privacyNote: "Used strictly to review your partner application",
        privacyLink: "Privacy policy",
      },
    },
    company: {
      metaTitle: "Company & Contact · ESTINAD",
      metaDescription:
        "ESTINAD (استناد) is a product-led technology company engineering global-standard commerce software in Algeria for MENA and Francophone markets.",
      eyebrow: "About ESTINAD",
      title: "Engineering durable operational foundations for real-world commerce.",
      intro:
        "ESTINAD (`استناد` — the solid pillar a business leans on) is a product-led software company built in Algeria to solve a real operational failure: shops run on paper, basic cash registers or desktop tools that leak cash and leave no record of who changed what.",
      manifesto: {
        eyebrow: "ESTINAD — Brand Manifesto",
        title: "Building the next era of operational software.",
        paragraphs: [
          "Software is entering a new era. Artificial intelligence, connected systems, and modern engineering are fundamentally transforming how businesses operate and how software is built.",
          "These advances create new possibilities, but they also raise expectations for clarity, reliability, and simplicity. At ESTINAD, we are building the next generation of operational software — thoughtfully engineered products that help businesses manage their operations, make better decisions, and grow with confidence.",
          "We believe great software is more than a collection of features. It is a foundation businesses rely on every day. That's why we put engineering quality, thoughtful design, and operational reliability at the heart of everything we build.",
          "Our approach is product-led. We develop focused solutions that solve real business problems, while continuously advancing the technology behind them.",
          "Our ambition is to bring world-class software engineering to the businesses shaping tomorrow, starting from Algeria and looking beyond its borders.",
        ],
        closing: "ESTINAD — Building the next era of operational software.",
        signoff: "Global standards. Algerian craftsmanship. Software you can rely on.",
      },
      meaningEyebrow: "Our Direction",
      meaningTitle: "Deep Algeria fortress first. Modular for MENA & Francophone scale.",
      meaningBody:
        "Every product we ship—Retail, Restaurant, Distribution + Van, and Central—shares one modular engineering core, one strict design system, and native trilingual craft in Arabic, French, and English.",
      principles: [
        {
          title: "Product-Led Discipline",
          body: "We build focused, repeatable software products—never bloated monolithic suites or custom agency forks.",
        },
        {
          title: "Proof Over Hype",
          body: "Every claim on this site maps to real architecture and shipped code. Pull the network cable and verify it yourself.",
        },
        {
          title: "Craft in Three Languages",
          body: "Arabic and French are equal first-class languages alongside English—across every screen, receipt, and report.",
        },
      ],
      contactEyebrow: "Direct Contact",
      contactTitle: "Talk to the ESTINAD team.",
      contactIntro:
        "Questions about a pilot, partnership, or product fit? Write to us directly and we respond within one working day.",
      directTitle: "Direct channels",
      direct: [
        { label: "General & Sales", value: "hello@estinad.com", href: "mailto:hello@estinad.com" },
        { label: "Support", value: "support@estinad.com", href: "mailto:support@estinad.com" },
        { label: "Hours", value: "Sunday – Thursday, 09:00 – 17:00 (CET/WAT)" },
        { label: "Base", value: "Algeria · Remote onboarding nationwide" },
      ],
      form: {
        name: "Full name",
        company: "Shop or company name",
        phone: "Phone / WhatsApp",
        email: "Email (optional if phone provided)",
        reason: "Topic",
        reasons: [
          "ESTINAD Retail pilot or trial",
          "ESTINAD Restaurant / Distribution inquiry",
          "Reseller partnership",
          "Enterprise integration",
          "General question",
        ],
        message: "Message",
        messagePlaceholder: "How can we help?",
        submit: "Send message",
        sending: "Sending…",
        sentTitle: "Message received.",
        sentBody: "Thank you. Our team will get back to you within one working day.",
        privacyNote: "Used only to answer your inquiry",
        privacyLink: "Privacy policy",
      },
    },
    demo: {
      metaTitle: "Book a Demo · ESTINAD",
      metaDescription:
        "Schedule a live walkthrough of ESTINAD Retail, Restaurant, Distribution + Van, or ESTINAD Central in Arabic or French.",
      eyebrow: "Live Walkthrough",
      title: "See ESTINAD running on real workflows.",
      intro:
        "Prefer a guided walkthrough before installing? Leave your WhatsApp number and product of interest—we schedule a 20-minute live demo in Arabic or French.",
      asideTitle: "What we cover in 20 minutes",
      aside: [
        "Live checkout on two tills at once",
        "Shift close with Z report, manager override, and stock movement audit",
        "Hardware compatibility check and exact rollout plan for your business",
      ],
      preferTitle: "Want to test Retail immediately?",
      preferBody:
        "Start the 14-day full trial directly on your own Windows PC—or email us at",
      email: "hello@estinad.com",
      form: {
        name: "Full name",
        company: "Shop or company name",
        phone: "WhatsApp phone number",
        email: "Email (optional)",
        product: "Product of interest",
        products: [
          "ESTINAD Retail (Shops & Supérettes)",
          "ESTINAD Restaurant (Cafés & Fast Food)",
          "ESTINAD Distribution + Van (Wholesalers)",
          "ESTINAD Central (in development)",
          "Multi-site / Enterprise",
        ],
        wilaya: "City / Wilaya",
        branches: "Number of counters or vans",
        message: "Anything specific you want to see?",
        messagePlaceholder: "e.g. Barcode inventory, 2 counters on LAN, van invoicing…",
        submit: "Book my demo",
        sending: "Sending…",
        sentTitle: "Demo request received.",
        sentBody:
          "We will reach out on WhatsApp within one working day to confirm your 20-minute slot.",
        whatsappCta: "Confirm faster on WhatsApp →",
        whatsappPrefix: "Hello ESTINAD, I requested a live product demo",
        privacyNote: "Used only to coordinate your demo",
        privacyLink: "Privacy policy",
      },
    },
  },

  fr: {
    meta: {
      title: "ESTINAD — Construire la nouvelle génération de logiciels opérationnels",
      description:
        "Des logiciels opérationnels conçus avec rigueur pour servir de socle durable aux entreprises — en partant de l'Algérie pour rayonner au-delà.",
      ogTitle: "ESTINAD — Construire la nouvelle génération de logiciels opérationnels",
      ogDescription:
        "Des standards internationaux. Un savoir-faire algérien. Des logiciels sur lesquels vous pouvez compter.",
    },
    nav: {
      products: "Produits",
      architecture: "Architecture",
      hardware: "Matériel",
      partners: "Partenaires",
      enterprise: "Entreprise",
      company: "Société",
      bookDemo: "Réserver une démo",
      startTrial: "Essai 14 jours",
      pricing: "Tarifs",
      productsIntro:
        "Une même architecture locale pour Retail, Restaurant, Distribution + Van et Central.",
      productsAll: "Voir tous les produits →",
      drawerDesc: {
        architecture: "Serveur local, noyau transactionnel et sécurité",
        hardware: "Équipements testés : PC, imprimantes et scanners",
        partners: "Programme revendeurs matériel dans les 58 wilayas",
        enterprise: "Déploiements multi-sites et intégrations sur mesure",
      },
      trustLine: "Installé sur votre PC · 100 % hors ligne · Conçu en Algérie",
    },
    footer: {
      tagline:
        "Des logiciels de commerce aux standards internationaux, conçus pour le terrain : opérationnels 100 % hors ligne sur vos propres machines, exacts au dinar près et prêts pour le cloud.",
      builtLine: "Conçu en Algérie pour le commerce réel au Maghreb, au Moyen-Orient et en Afrique francophone.",
      cols: {
        products: "Produits",
        platform: "Plateforme & Réseau",
        company: "Société",
      },
      platformLinks: [
        { label: "Architecture & Sécurité", href: "/architecture" },
        { label: "Matériel de référence", href: "/hardware" },
        { label: "Partenaires revendeurs", href: "/partners" },
        { label: "Entreprise & Intégrations", href: "/enterprise" },
      ],
      companyLinks: [
        { label: "À propos & Contact", href: "/company" },
        { label: "Manifeste", href: "/company#manifesto" },
        { label: "Tarifs ESTINAD Retail", href: "/products/retail/pricing" },
        { label: "Démarrer l'essai 14 jours", href: "/products/retail/trial" },
        { label: "Réserver une démo", href: "/demo" },
      ],
      rights: "Tous droits réservés.",
    },
    home: {
      hero: {
        eyebrow: "Infrastructure logicielle de commerce",
        titleLine1: "Des logiciels de commerce aux standards internationaux,",
        titleLine2: "conçus pour le terrain.",
        titleTail: "100 % hors ligne. Exacts au dinar près.",
        sub: "Installés sur vos propres machines pour que votre caisse ne s'arrête jamais en cas de coupure internet — avec contrôle strict des espèces et des stocks sur votre serveur local, et une passerelle optionnelle vers le cloud.",
        ctaPrimary: "Démarrer l'essai Retail 14 jours",
        ctaSecondary: "Découvrir les produits",
        signals: [
          "100 % hors ligne sur votre propre PC",
          "Caisse et stock vérifiés sur serveur local",
          "Arabe · Français · Anglais natifs",
        ],
      },
      ladder: {
        eyebrow: "Une seule colonne vertébrale",
        title: "Commencez sur votre propre PC. Passez au cloud à votre rythme.",
        intro:
          "Chaque produit ESTINAD garde l'autorité opérationnelle dans votre établissement. Le cloud ajoute le suivi à distance, la sauvegarde et la vente en ligne sans jamais bloquer la caisse.",
        phases: [
          {
            step: "01",
            badge: "Socle",
            title: "Exploitation sur site",
            body: "Votre PC héberge votre magasin, cuisine ou dépôt 100 % hors ligne. Ventes, retours, sessions de caisse et stocks sont validés localement.",
          },
          {
            step: "02",
            badge: "Compagnon",
            title: "Suivi à distance & Vente hybride",
            body: "Une synchronisation unidirectionnelle alimente ESTINAD Central pour le tableau de bord dirigeant, la sauvegarde cloud chiffrée (en déploiement) et la boutique liée au stock réel.",
          },
          {
            step: "03",
            badge: "Horizon",
            title: "Plateforme de commerce cloud",
            body: "Développez vos ventes en ligne et votre expansion régionale sur le même modèle modulaire — sans jamais reconstruire votre caisse physique.",
          },
        ],
      },
      products: {
        eyebrow: "Gamme de produits",
        title: "Des produits dédiés sur un même noyau modulaire.",
        body: "Chaque métier dispose de son application ciblée — jamais un empilement confus d'options — reposant sur le même noyau transactionnel et le même système d'interface.",
        cta: "Comparer tous les produits",
      },
      pillars: {
        eyebrow: "Pourquoi ESTINAD",
        title: "Conçu pour stopper les fuites, pas seulement imprimer des tickets.",
        body: "Les logiciels basiques perdent de la caisse à la clôture et figent quand internet coupe. ESTINAD impose des règles strictes directement sur votre serveur local.",
        items: [
          {
            title: "Serveur local sans coupure",
            body: "Chaque magasin ou dépôt tourne sur son propre serveur. Débranchez le câble internet : encaissement, lecture de codes-barres et impression continuent sans interruption.",
          },
          {
            title: "Noyau transactionnel validé",
            body: "Prix, remises, retours, sessions de caisse et entrées de stock passent par un noyau unique sur votre serveur — finies les modifications silencieuses et les stocks inexpliqués.",
          },
          {
            title: "PIN, rôles et clôture de caisse",
            body: "Chaque caissier agit selon ses droits. Les remises et retours sensibles exigent une autorisation du gérant, et chaque session de caisse se clôture en comparant le comptage réel au montant attendu.",
          },
          {
            title: "Relais cloud unidirectionnel",
            body: "La caisse n'attend jamais un serveur distant. Les événements validés localement remontent automatiquement vers ESTINAD Central dès que la connexion revient.",
          },
        ],
        architectureCta: "Lire l'architecture complète →",
      },
      flagship: {
        eyebrow: "Disponible maintenant · Produit phare",
        title: "Contrôle sans fuite pour les magasins avec personnel.",
        body: "Conçu pour les supérettes, cosmétiques, boutiques de vêtements et commerces multi-références (2 employés et plus) où le propriétaire n'est pas derrière la caisse toute la journée.",
        notes: [
          "Comptage de caisse à la clôture face au montant attendu, avec rapports X et Z",
          "Chaque mouvement de stock relié à une commande fournisseur, réception, vente ou inventaire",
          "Essai complet de 14 jours sur votre PC Windows avec première heure d'installation guidée",
        ],
        primaryCta: "Découvrir ESTINAD Retail",
        secondaryCta: "Démarrer l'essai 14 jours",
      },
      tracks: {
        eyebrow: "Grandir avec ESTINAD",
        title: "Pensé pour les revendeurs et les structures exigeantes.",
        resellers: {
          badge: "Réseau partenaires · 58 wilayas",
          title: "Revendeurs informatique & matériel de caisse",
          body: "Gardez 100 % de vos marges matériel et installation, percevez une marge logicielle directe plus des commissions sur renouvellements annuels, et gérez vos licences dans ESTINAD Control.",
          cta: "Rejoindre le programme partenaires →",
        },
        enterprise: {
          badge: "Extensions Entreprise",
          title: "Intégrations multi-sites & grossistes",
          body: "Vous gérez un réseau multi-sites ou un dépôt de gros avec des besoins ERP, comptables ou de migration ? Notre équipe d'ingénierie réalise des intégrations cadrées sur le noyau ESTINAD.",
          cta: "Découvrir l'offre Entreprise →",
        },
      },
      finalCta: {
        eyebrow: "Commencez par la preuve",
        title: "Testez ESTINAD sur votre propre caisse.",
        body: "Installez ESTINAD Retail sur votre PC Windows pendant 14 jours — produit complet, sans carte bancaire, première heure d'accompagnement en français ou en arabe.",
        primary: "Démarrer l'essai 14 jours",
        secondary: "Réserver une démo",
      },
    },
    trial: {
      metaTitle: "Essai 14 jours · ESTINAD Retail",
      metaDescription:
        "Demandez votre essai complet de 14 jours d'ESTINAD Retail sur votre PC Windows. Sans carte bancaire, lien de téléchargement envoyé par WhatsApp le jour ouvré même.",
      eyebrow: "ESTINAD Retail · Essai 14 jours",
      title: "Testez le contrôle sans fuite sur votre propre PC.",
      intro:
        "Le produit complet pendant 14 jours, sans carte bancaire et sans e-mail obligatoire. Indiquez les coordonnées de votre magasin : nous envoyons le lien d'installation sur WhatsApp le jour ouvré même, avec une séance guidée d'une heure.",
      includedTitle: "Ce que comprend l'essai de 14 jours",
      included: [
        "Application de bureau ESTINAD Retail complète et serveur local du magasin",
        "Scan code-barres, impression tickets 80 mm, sessions de caisse et journal de stock",
        "Connexions par PIN, validations gérant et rapports Z de clôture",
        "Première heure d'installation guidée à distance, en français ou en arabe",
      ],
      reqsTitle: "Configuration minimale",
      reqs: [
        "PC Windows 10 ou Windows 11 (4 Go de RAM minimum, 8 Go recommandés)",
        "Fonctionne immédiatement sans accessoires — branchez scanner USB, imprimante 80 mm et tiroir quand vous êtes prêt",
        "Internet requis une seule fois pour activer l'essai ; la vente quotidienne tourne sur votre propre PC",
      ],
      handoffNote:
        "Pas encore d'équipement ? Précisez-le sur WhatsApp : nous vérifions votre matériel ou vous orientons vers un kit de référence.",
      form: {
        shop: "Nom du magasin",
        shopPlaceholder: "ex. Supérette El Baraka",
        phone: "Numéro WhatsApp",
        phonePlaceholder: "05 / 06 / 07 …",
        businessType: "Activité du magasin",
        businessTypes: [
          "Supérette / Alimentation générale",
          "Cosmétiques & Parapharmacie",
          "Prêt-à-porter & Chaussures",
          "Électronique & Accessoires",
          "Quincaillerie / Maison",
          "Autre commerce multi-références",
        ],
        counters: "Nombre de caisses",
        counterOptions: ["1 caisse", "2 à 3 caisses", "4 caisses et plus"],
        wilaya: "Ville / Wilaya",
        wilayaPlaceholder: "ex. Alger, Oran, Sétif…",
        email: "E-mail (facultatif)",
        emailPlaceholder: "Facultatif",
        submit: "Recevoir le lien d'essai 14 jours",
        sending: "Envoi en cours…",
        sentTitle: "Demande d'essai enregistrée.",
        sentBody:
          "Nous vous envoyons le lien de téléchargement ESTINAD Retail et le créneau de première heure sur WhatsApp le jour ouvré même (dimanche au jeudi).",
        whatsappCta: "Continuer sur WhatsApp avec ma référence →",
        whatsappPrefix: "Bonjour ESTINAD, j'ai demandé l'essai 14 jours d'ESTINAD Retail",
        privacyNote: "Vos données servent uniquement à envoyer le logiciel et accompagner votre essai",
        privacyLink: "Politique de confidentialité",
      },
    },
    retailPricing: {
      eyebrow: "ESTINAD Retail · Modèle commercial",
      title: "Une licence pour votre magasin. Un abonnement annuel pour la faire vivre.",
      body: "Conçu pour la façon dont les commerces achètent leurs logiciels en Algérie : une licence initiale pour votre serveur de magasin et vos caisses, et un abonnement annuel qui maintient le logiciel sous licence, à jour et assisté.",
      licenceLabel: "01 · Licence logicielle unique",
      licenceTitle: "Votre magasin, installé",
      licenceSub: "Par serveur de magasin + par caisse supplémentaire",
      licencePoints: [
        "Installé sur votre propre PC Windows — votre caisse et votre base restent chez vous",
        "Vos données de ventes et de stock restent sur votre PC",
        "Accompagnement de première heure à distance en français ou en arabe",
        "Aucun matériel imposé : utilisez votre PC, scanner et imprimante 80 mm actuels",
      ],
      planLabel: "02 · Abonnement annuel",
      planTitle: "Licence, mises à jour et assistance",
      planSub: "Renouvellement annuel après la 1re année",
      planPoints: [
        "Mises à jour et corrections du logiciel",
        "Assistance WhatsApp et téléphone (dimanche–jeudi, 9 h – 17 h, FR & AR)",
        "Sauvegardes locales planifiées, vérifiées avant chaque restauration",
        "Renouvellement de la licence du serveur et des caisses",
      ],
      lapseTitle: "Toujours prévenu avant tout arrêt.",
      lapseBody:
        "Le logiciel vous prévient avant la fin de votre abonnement, puis vous laisse un délai de grâce. Une vente commencée se termine toujours, et vos données restent sur votre PC.",
      pilotBadge: "Offre Pilote H1",
      pilotNote:
        "Les grilles tarifaires définitives en DA sont en cours de validation avec nos premiers magasins pilotes. Les commerces pilotes fondateurs (2 employés et plus) bénéficient de conditions préférentielles la 1re année.",
      ctaTrial: "Démarrer l'essai 14 jours",
      ctaQuote: "Demander le tarif pilote",
      detailsLink: "Voir le détail du modèle tarifaire et la FAQ →",
      faqTitle: "Questions sur les licences et tarifs",
      faqs: [
        {
          q: "Pourquoi une licence initiale plus un abonnement annuel ?",
          a: "La licence installe votre magasin : le serveur et chaque caisse. L'abonnement annuel maintient la licence active et finance le travail qui continue après l'installation : mises à jour, corrections et assistance par WhatsApp et téléphone.",
        },
        {
          q: "Que se passe-t-il si je ne renouvelle pas le suivi annuel ?",
          a: "Le logiciel vous prévient avant l'échéance, puis vous laisse un délai de grâce. Une vente commencée se termine toujours. Après ce délai, la caisse est verrouillée jusqu'au renouvellement. Vos données restent sur votre PC pendant tout ce temps.",
        },
        {
          q: "Comment régler et activer la licence ?",
          a: "Paiement par virement bancaire, espèces ou chèque à l'activation. Votre clé de licence liée au poste est émise via ESTINAD Control le jour ouvré même, ou par l'intermédiaire d'un revendeur local partenaire.",
        },
        {
          q: "Dois-je acheter le matériel chez ESTINAD ?",
          a: "Non. ESTINAD est 100 % logiciel. Utilisez votre PC Windows 10/11, votre scanner USB et votre imprimante thermique 80 mm, ou demandez un kit de référence testé auprès d'un partenaire local.",
        },
      ],
    },
    architecture: {
      metaTitle: "Architecture & Sécurité · ESTINAD",
      metaDescription:
        "Comment ESTINAD conçoit ses logiciels de magasin : un serveur dans votre magasin, un noyau transactionnel et une traçabilité par PIN et par rôle.",
      eyebrow: "Ingénierie & Sécurité",
      title: "Un serveur dans votre magasin. Chaque action contrôlée et enregistrée.",
      intro:
        "La plupart des logiciels laissent chaque caisse agir seule et ne gardent aucune trace de qui a modifié quoi. ESTINAD fait passer chaque caisse et chaque appareil par un serveur durci installé dans votre magasin, qui contrôle et enregistre chaque action.",
      primaryCta: "Démarrer l'essai Retail 14 jours",
      secondaryCta: "Découvrir les produits",
      diagramEyebrow: "Topologie système",
      diagramTitle: "Une seule source d'écriture par fait. Chaque caisse passe par elle.",
      diagramIntro:
        "Votre serveur de magasin fait autorité pour chaque caisse, tablette et camion. Chaque vente, retour et comptage y est contrôlé et enregistré une seule fois, et chaque appareil connecté voit le résultat.",
      nodes: {
        counter: {
          title: "Caisses, Cuisine & Camions",
          items: [
            "Postes Windows (LAN) et camions Android",
            "Connexion PIN et droits par rôle",
            "Impression thermique USB/LAN et scan code-barres",
          ],
        },
        host: {
          title: "Serveur sur site (Votre PC)",
          items: [
            "Base de données locale dédiée",
            "Noyau transactionnel (/api/cmd/submit)",
            "Écritures idempotentes, journal de caisse et audit",
          ],
        },
        cloud: {
          title: "Appareils du gérant et du stock",
          items: [
            "Téléphones et tablettes appairés sur le réseau du magasin",
            "Tableau de bord et stock à jour à chaque vente enregistrée",
            "Les rôles décident de ce que chacun voit",
          ],
        },
      },
      arrows: {
        lan: "Réseau du magasin (LAN)",
        relay: "Mises à jour en direct sur le réseau du magasin",
      },
      invariantsEyebrow: "Garanties d'architecture",
      invariantsTitle: "Cinq invariants d'ingénierie imposés par le code.",
      invariantsIntro:
        "Ce ne sont pas des promesses commerciales : ce sont des règles structurelles appliquées dans chaque produit de commerce ESTINAD.",
      invariants: [
        {
          title: "1. Noyau de commandes transactionnel",
          body: "Chaque opération critique (vente, retour, réception stock, clôture de session, gestion utilisateur) s'exécute dans une seule transaction atomique avec sa trace d'audit et son événement de synchronisation.",
        },
        {
          title: "2. Réessais idempotents",
          body: "Chaque commande porte un identifiant déterministe et une empreinte de contenu. Un réseau instable ou un double clic rejoue exactement le même résultat — sans jamais doubler une vente ou un débit de stock.",
        },
        {
          title: "3. Isolation stricte des produits et des données",
          body: "Retail, Restaurant et Distribution partagent des modules cœur tout en conservant des exécutables séparés, des ports dédiés et des bases totalement isolées.",
        },
        {
          title: "4. Droits de licence non bloquants",
          body: "Les droits de licence signés sont vérifiés localement sur votre serveur. Une coupure réseau ou une échéance ne bloque jamais une session de caisse en cours.",
        },
        {
          title: "5. Adaptateurs régionaux modulaires",
          body: "Fiscalité, devises et moyens de paiement vivent derrière des adaptateurs modulaires — bâtis à fond pour l'Algérie d'abord et prêts pour le Maghreb, le Moyen-Orient et l'Afrique francophone.",
        },
      ],
      securityEyebrow: "Contrôle opérationnel",
      securityTitle: "Conçu pour éliminer les écarts de caisse et de stock.",
      securityPoints: [
        "Chaque opérateur se connecte avec son propre PIN et ses droits — aucun compte administrateur partagé en caisse",
        "Les validations gérant sont liées cryptographiquement à l'opération, la remise ou le retour précis",
        "Les clôtures comparent l'argent compté au montant attendu, et le rapport Z enregistre tout écart",
        "Chaque variation de stock renvoie à une réception fournisseur, une vente, un retour ou un inventaire enregistré",
        "Sauvegardes locales automatisées avec contrôle d'intégrité avant toute restauration",
      ],
      ctaTitle: "Vérifiez l'architecture sur votre propre machine.",
      ctaBody:
        "Installez ESTINAD Retail pendant 14 jours, ajoutez une deuxième caisse et constatez par vous-même.",
    },
    enterprise: {
      metaTitle: "Entreprise & Extensions Plateforme · ESTINAD",
      metaDescription:
        "Déploiements multi-sites, intégrations ERP/comptables et extensions modulaires financées, bâtis directement sur le noyau ESTINAD.",
      eyebrow: "Ingénierie Entreprise",
      title: "Étendez la plateforme ESTINAD aux opérations complexes.",
      intro:
        "ESTINAD est un éditeur de produits — jamais une agence de développement sur mesure. Lorsque des réseaux multi-sites ou des grossistes nécessitent des intégrations au-delà de notre gamme standard, nos ingénieurs les construisent proprement sur le noyau ESTINAD.",
      boundaryTitle: "Notre règle d'ingénierie produit",
      boundaryBody:
        "Nous ne créons jamais de copies isolées (« forks ») qui cassent à la mise à jour suivante. Chaque intégration ou module financé suit l'architecture modulaire ESTINAD et continue de recevoir toutes les évolutions cœur.",
      whatTitle: "Ce que nous livrons aux comptes Entreprise",
      whatItems: [
        {
          title: "Déploiements cadrés & migration de données",
          body: "Import structuré de catalogues, reprise de stock d'ouverture, architecture réseau locale et accompagnement par étapes pour réseaux et dépôts.",
        },
        {
          title: "Intégrations comptables, ERP & transporteurs",
          body: "Connecteurs modulaires reliant votre serveur de magasin à vos exports comptables, votre ERP ou vos prestataires de livraison.",
        },
        {
          title: "Modules cœur financés",
          body: "Accélérez une fonctionnalité métier prioritaire directement dans la plateforme ESTINAD — avec tests complets et mises à jour garanties.",
        },
      ],
      notTitle: "Ce que nous refusons volontairement",
      notItems: [
        "Sites vitrines sur mesure, prestations d'agence web ou régie informatique",
        "Versions privées divergentes qui coupent votre entreprise des mises à jour de sécurité et de conformité",
        "Conseil horaire sans périmètre ni livrable opérationnel concret",
      ],
      formEyebrow: "Cadrer une intégration",
      formTitle: "Présentez-nous votre structure.",
      formIntro:
        "Indiquez vos sites, vos outils actuels et votre objectif d'intégration. Nous répondons sous un jour ouvré avec un avis franc de faisabilité et un périmètre clair.",
      asideTitle: "Comment se déroule le cadrage",
      aside: [
        "1. Appel d'architecture (30 min, technique et métier)",
        "2. Spécification écrite à périmètre fixe avec livrables et calendrier",
        "3. Livraison directe sur les versions standard d'ESTINAD, sans impasse technique",
      ],
      form: {
        name: "Nom complet",
        company: "Société / Groupe",
        phone: "Téléphone / WhatsApp",
        email: "E-mail professionnel (facultatif si téléphone saisi)",
        scope: "Besoin principal",
        scopes: [
          "Déploiement Retail multi-sites",
          "Déploiement Dépôt Distribution + Camions",
          "Intégration comptable / ERP",
          "Module plateforme financé",
          "Migration de données & revue d'architecture",
        ],
        sites: "Nombre de sites ou de camions",
        wilaya: "Wilaya principale / Pays",
        currentTools: "ERP, comptabilité ou logiciel de caisse actuel",
        message: "Exigences opérationnelles",
        messagePlaceholder: "Décrivez vos flux, volumes et systèmes à connecter…",
        submit: "Demander une revue d'architecture",
        sending: "Envoi en cours…",
        sentTitle: "Demande Entreprise enregistrée.",
        sentBody:
          "Notre équipe d'ingénierie étudie votre demande et vous répond sous un jour ouvré.",
        privacyNote: "Utilisé strictement pour évaluer votre périmètre technique",
        privacyLink: "Politique de confidentialité",
      },
    },
    hardware: {
      metaTitle: "Matériel de référence testé · ESTINAD",
      metaDescription:
        "ESTINAD est 100 % logiciel. Utilisez votre PC Windows, imprimante thermique et scanner actuels, ou demandez un kit de référence testé via un partenaire local.",
      eyebrow: "Matériel de référence · Zéro verrouillage",
      title: "Utilisez votre PC actuel ou un kit de référence testé.",
      intro:
        "ESTINAD ne détient aucun stock matériel et n'impose aucun terminal propriétaire. Exécutez ESTINAD sur des PC Windows 10/11 et périphériques ESC/POS standards — ou demandez un kit installé sur site par un partenaire local.",
      policyNote:
        "Transparence : ESTINAD publie des configurations de référence testées en banc, jamais des « certifications » matérielles. La fourniture et la garantie relèvent des revendeurs partenaires locaux.",
      primaryCta: "Vérifier mon matériel actuel",
      secondaryCta: "Demander un kit et l'installation",
      navLinks: [
        { label: "Kits de référence", href: "/hardware" },
        { label: "Vérifier la compatibilité", href: "/hardware/compatibility" },
        { label: "Demande de kit & pose", href: "/hardware/quote" },
      ],
      kitsEyebrow: "Configurations testées en banc",
      kitsTitle: "Du matériel standard et disponible pour chaque produit ESTINAD.",
      kits: [
        {
          badge: "ESTINAD Retail",
          title: "Kit Caisse Unique",
          audience: "Supérettes, cosmétiques, prêt-à-porter et commerces multi-références",
          specs: [
            "Mini PC ou All-in-One Windows 10/11 (8 Go RAM, SSD)",
            "Imprimante thermique tickets 80 mm USB/LAN ESC/POS",
            "Lecteur code-barres USB 1D/2D + tiroir-caisse RJ11",
          ],
          cta: "Demander cette configuration →",
          href: "/hardware/quote?kit=retail-counter-kit",
        },
        {
          badge: "ESTINAD Retail · Multi-caisses",
          title: "Serveur magasin + Caisses supplémentaires",
          audience: "Magasins avec 2 à 3 caisses en réseau local (LAN)",
          specs: [
            "PC serveur dédié en Ethernet câblé (onduleur recommandé)",
            "1 à 2 postes caisse Windows reliés sur le même réseau local",
            "Imprimante 80 mm, scanner et tiroir par caisse",
          ],
          cta: "Demander une étude multi-caisses →",
          href: "/hardware/quote?kit=multi-site-rollout",
        },
        {
          badge: "ESTINAD Restaurant",
          title: "Kit Comptoir + Cuisine",
          audience: "Cafés, fast-food, restauration au comptoir et boulangeries",
          specs: [
            "Terminal tactile Windows 10/11 au comptoir",
            "Imprimante tickets 80 mm comptoir + imprimante cuisine LAN",
            "Tiroir-caisse RJ11 déclenché à l'encaissement espèces",
          ],
          cta: "Demander le kit Restaurant →",
          href: "/hardware/quote?kit=restaurant-counter-kit",
        },
        {
          badge: "ESTINAD Distribution + Van",
          title: "Kit Dépôt + Camions de vente",
          audience: "Grossistes, dépôts et flottes de vente embarquée",
          specs: [
            "PC back-office dépôt Windows (LAN câblé + onduleur)",
            "Smartphone ou tablette Android robuste par camion (ESTINAD Van)",
            "Imprimante thermique mobile Bluetooth 80 mm par camion",
          ],
          cta: "Demander le kit Dépôt & Van →",
          href: "/hardware/quote?kit=inventory-kit",
        },
      ],
      rulesEyebrow: "Principes matériel",
      rulesTitle: "Pourquoi nous refusons le verrouillage matériel.",
      rules: [
        {
          title: "Gardez ce qui fonctionne",
          body: "Vous possédez déjà un PC Windows, un scanner ou une imprimante thermique ? Vérifiez leur compatibilité avant tout achat.",
        },
        {
          title: "Remplaçable le jour même",
          body: "Les imprimantes ESC/POS et lecteurs USB standards se trouvent et se remplacent immédiatement dans n'importe quelle wilaya.",
        },
        {
          title: "Installation par partenaire local",
          body: "Nos partenaires locaux assurent câblage, pilotes d'impression et mise en service sur place.",
        },
      ],
    },
    partners: {
      metaTitle: "Partenaires Revendeurs · ESTINAD",
      metaDescription:
        "Devenez partenaire ESTINAD dans les 58 wilayas. Conservez 100 % de vos marges matériel et pose, percevez des marges logicielles récurrentes et gérez vos clients dans ESTINAD Control.",
      eyebrow: "Programme Partenaires · 58 Wilayas",
      title: "Vendez un logiciel de commerce aux standards internationaux avec votre matériel.",
      intro:
        "ESTINAD reste 100 % logiciel afin que les revendeurs informatiques et matériel de caisse maîtrisent la fourniture matérielle, l'installation sur site et la relation client locale.",
      economicsEyebrow: "Modèle partenaire",
      economicsTitle: "Pensé pour la rentabilité des revendeurs dès le premier client.",
      economics: [
        {
          title: "100 % du matériel et de la pose",
          body: "Nous ne vendons aucun matériel. Vous fournissez PC, imprimantes, scanners et installation sur site en conservant 100 % de cette marge.",
        },
        {
          title: "Marge directe + commissions annuelles",
          body: "Percevez une marge immédiate sur les licences initiales (cible 25–35 %) ainsi qu'une commission récurrente sur les renouvellements annuels.",
        },
        {
          title: "Portail partenaire ESTINAD Control",
          body: "Générez des essais, activez les licences, suivez les échéances et accompagnez vos clients depuis un portail unifié.",
        },
        {
          title: "Moins d'appels d'urgence",
          body: "Une architecture locale fiable et transactionnelle réduit drastiquement le SAV terrain et renforce votre réputation.",
        },
      ],
      whoEyebrow: "Profils recherchés",
      whoTitle: "Partenaires idéaux en Algérie et région MENA",
      whoPoints: [
        "Revendeurs de matériel de caisse (Mini PC, imprimantes thermiques, tiroirs-caisses, scanners)",
        "Prestataires informatiques régionaux installant des commerces, cafés et grossistes",
        "Intégrateurs déployant des configurations multi-caisses ou de distribution de gros",
      ],
      formEyebrow: "Candidature Partenaire",
      formTitle: "Devenez revendeur ESTINAD.",
      formIntro:
        "Indiquez votre wilaya, votre gamme matérielle et votre clientèle. Nous recrutons nos partenaires régionaux fondateurs directement.",
      asideTitle: "Prochaines étapes",
      aside: [
        "1. Échange direct : démonstration produit, grille de marges et territoire",
        "2. Licence partenaire de démonstration pour tester sur votre propre matériel",
        "3. Accès ESTINAD Control dès vos premières installations actives",
      ],
      form: {
        name: "Nom complet",
        company: "Société / Magasin",
        phone: "Numéro WhatsApp",
        email: "E-mail (facultatif si téléphone saisi)",
        partnerType: "Profil partenaire",
        types: [
          "Revendeur matériel de caisse / POS",
          "Installateur & maintenance informatique",
          "Intégrateur / Consultant ERP",
          "Distributeur régional",
        ],
        territory: "Wilaya(s) / Région couverte",
        segment: "Clientèle principale (Commerce, Restauration, Gros…)",
        message: "Présentez votre volume actuel et votre catalogue matériel",
        submit: "Envoyer ma candidature partenaire",
        sending: "Envoi en cours…",
        sentTitle: "Candidature partenaire enregistrée.",
        sentBody:
          "Nous étudions votre profil et vous recontactons sous deux jours ouvrés par WhatsApp ou e-mail.",
        privacyNote: "Utilisé strictement pour étudier votre candidature partenaire",
        privacyLink: "Politique de confidentialité",
      },
    },
    company: {
      metaTitle: "Société & Contact · ESTINAD",
      metaDescription:
        "ESTINAD (استناد) est une société technologique produit conçue en Algérie, bâtissant des logiciels de commerce aux standards internationaux.",
      eyebrow: "À propos d'ESTINAD",
      title: "Bâtir des fondations opérationnelles solides pour le commerce réel.",
      intro:
        "ESTINAD (« استناد » — le pilier sur lequel une entreprise s'appuie) est née en Algérie face à un constat clair : trop de commerces tournent sur papier, sur une caisse enregistreuse basique ou sur des logiciels qui laissent fuir la caisse sans garder trace de qui a modifié quoi.",
      manifesto: {
        eyebrow: "ESTINAD — Manifeste",
        title: "Construire la nouvelle génération de logiciels de gestion.",
        paragraphs: [
          "Le monde du logiciel entre dans une nouvelle ère. L'intelligence artificielle, les systèmes connectés et les nouvelles pratiques d'ingénierie transforment en profondeur le fonctionnement des entreprises et la manière dont les logiciels sont conçus.",
          "Ces évolutions ouvrent de nouvelles perspectives, tout en renforçant les exigences en matière de clarté, de fiabilité et de simplicité. Chez ESTINAD, nous construisons la nouvelle génération de logiciels opérationnels : des produits conçus avec rigueur pour aider les entreprises à maîtriser leurs activités, à prendre de meilleures décisions et à se développer en toute confiance.",
          "Nous sommes convaincus qu'un excellent logiciel ne se résume pas à un ensemble de fonctionnalités. C'est un socle sur lequel les entreprises s'appuient chaque jour. C'est pourquoi nous plaçons la qualité de l'ingénierie, la pertinence du design et la fiabilité opérationnelle au cœur de chacune de nos réalisations.",
          "Notre approche est centrée sur le produit. Nous développons des solutions ciblées qui répondent à de véritables enjeux métier, tout en faisant évoluer continuellement les technologies qui les soutiennent.",
          "Notre ambition est de rendre l'excellence de l'ingénierie logicielle accessible aux entreprises qui construisent le monde de demain, en partant de l'Algérie pour rayonner au-delà de ses frontières.",
        ],
        closing: "ESTINAD — Construire la nouvelle génération de logiciels opérationnels.",
        signoff: "Des standards internationaux. Un savoir-faire algérien. Des logiciels sur lesquels vous pouvez compter.",
      },
      meaningEyebrow: "Notre cap",
      meaningTitle: "Une forteresse profonde en Algérie. Une base modulaire pour la région.",
      meaningBody:
        "Chaque produit — Retail, Restaurant, Distribution + Van et Central — repose sur un même noyau d'ingénierie, une même exigence d'interface et une qualité native en arabe, français et anglais.",
      principles: [
        {
          title: "Discipline produit",
          body: "Nous construisons des produits ciblés et réplicables — jamais d'usines à gaz ni de développements jetables.",
        },
        {
          title: "La preuve avant le discours",
          body: "Chaque affirmation sur ce site correspond à du code livré. Débranchez le câble réseau et vérifiez par vous-même.",
        },
        {
          title: "Exigence trilingue",
          body: "L'arabe et le français sont traités à égalité parfaite avec l'anglais sur chaque écran, ticket et rapport.",
        },
      ],
      contactEyebrow: "Contact direct",
      contactTitle: "Parlez à l'équipe ESTINAD.",
      contactIntro:
        "Une question sur un pilote, un partenariat ou la compatibilité d'un produit ? Écrivez-nous directement : réponse sous un jour ouvré.",
      directTitle: "Coordonnées directes",
      direct: [
        { label: "Commercial & Général", value: "hello@estinad.com", href: "mailto:hello@estinad.com" },
        { label: "Assistance", value: "support@estinad.com", href: "mailto:support@estinad.com" },
        { label: "Horaires", value: "Dimanche – Jeudi, 09 h 00 – 17 h 00" },
        { label: "Implantation", value: "Algérie · Mise en service à distance partout" },
      ],
      form: {
        name: "Nom complet",
        company: "Magasin ou société",
        phone: "Téléphone / WhatsApp",
        email: "E-mail (facultatif si téléphone saisi)",
        reason: "Objet",
        reasons: [
          "Essai ou pilote ESTINAD Retail",
          "Renseignement Restaurant / Distribution",
          "Partenariat revendeur",
          "Intégration Entreprise",
          "Question générale",
        ],
        message: "Message",
        messagePlaceholder: "Comment pouvons-nous vous aider ?",
        submit: "Envoyer le message",
        sending: "Envoi en cours…",
        sentTitle: "Message bien reçu.",
        sentBody: "Merci. Notre équipe vous répond sous un jour ouvré.",
        privacyNote: "Utilisé uniquement pour répondre à votre demande",
        privacyLink: "Politique de confidentialité",
      },
    },
    demo: {
      metaTitle: "Réserver une démo · ESTINAD",
      metaDescription:
        "Planifiez une démonstration en direct d'ESTINAD Retail, Restaurant, Distribution + Van ou ESTINAD Central en français ou en arabe.",
      eyebrow: "Démonstration en direct",
      title: "Voyez ESTINAD en conditions réelles.",
      intro:
        "Vous préférez une présentation guidée avant d'installer ? Laissez votre numéro WhatsApp et le produit souhaité : nous planifions une démo de 20 minutes en français ou en arabe.",
      asideTitle: "Au programme en 20 minutes",
      aside: [
        "Encaissement en direct sur deux caisses à la fois",
        "Clôture de session avec rapport Z, validation gérant et journal de stock",
        "Vérification de votre matériel et plan de mise en service adapté",
      ],
      preferTitle: "Envie de tester Retail tout de suite ?",
      preferBody:
        "Lancez l'essai complet de 14 jours directement sur votre PC Windows — ou écrivez-nous à",
      email: "hello@estinad.com",
      form: {
        name: "Nom complet",
        company: "Magasin ou société",
        phone: "Numéro WhatsApp",
        email: "E-mail (facultatif)",
        product: "Produit souhaité",
        products: [
          "ESTINAD Retail (Magasins & Supérettes)",
          "ESTINAD Restaurant (Cafés & Restauration)",
          "ESTINAD Distribution + Van (Grossistes)",
          "ESTINAD Central (en développement)",
          "Multi-sites / Entreprise",
        ],
        wilaya: "Ville / Wilaya",
        branches: "Nombre de caisses ou de camions",
        message: "Un point précis à voir ensemble ?",
        messagePlaceholder: "ex. Stock code-barres, 2 caisses en réseau local, facturation camion…",
        submit: "Réserver ma démo",
        sending: "Envoi en cours…",
        sentTitle: "Demande de démo enregistrée.",
        sentBody:
          "Nous vous contactons sur WhatsApp sous un jour ouvré pour confirmer votre créneau de 20 minutes.",
        whatsappCta: "Confirmer plus vite sur WhatsApp →",
        whatsappPrefix: "Bonjour ESTINAD, j'ai demandé une démonstration en direct",
        privacyNote: "Utilisé uniquement pour organiser votre démonstration",
        privacyLink: "Politique de confidentialité",
      },
    },
  },

  ar: {
    meta: {
      title: "ESTINAD — نبني الجيل القادم من البرمجيات التشغيلية",
      description:
        "منتجات برمجية تشغيلية مُهندَسة بعناية لتكون أساساً متيناً تعتمد عليه الشركات يومياً — انطلاقاً من الجزائر وبامتداد يتجاوز حدودها.",
      ogTitle: "ESTINAD — نبني الجيل القادم من البرمجيات التشغيلية",
      ogDescription:
        "معايير عالمية. صناعة جزائرية. برمجيات يُعتمد عليها.",
    },
    nav: {
      products: "المنتجات",
      architecture: "الهندسة",
      hardware: "المعدات",
      partners: "الشركاء",
      enterprise: "المؤسسات",
      company: "الشركة",
      bookDemo: "احجز عرضًا",
      startTrial: "تجربة 14 يومًا",
      pricing: "الأسعار",
      productsIntro:
        "بنية محلية موحّدة تجمع ESTINAD Retail وRestaurant وDistribution + Van وCentral.",
      productsAll: "عرض جميع المنتجات ←",
      drawerDesc: {
        architecture: "الخادم المحلي، النواة التعاقدية والأمان",
        hardware: "معدات مختبَرة: حواسيب، طابعات وقارئات باركود",
        partners: "برنامج موزعي المعدات في 58 ولاية",
        enterprise: "نشر متعدد الفروع وتكاملات مخصصة",
      },
      trustLine: "مثبّت على حاسوبك · 100٪ دون إنترنت · مُهندَس في الجزائر",
    },
    footer: {
      tagline:
        "برمجيات تجارة بمعايير عالمية، مُهندَسة للعمل الميداني الحقيقي: مثبّتة على أجهزتك الخاصة لتعمل 100٪ دون إنترنت، دقيقة إلى آخر دينار، وجاهزة للسحابة حين تتوسّع.",
      builtLine: "مبنية في الجزائر للتجارة الواقعية في شمال إفريقيا والشرق الأوسط والأسواق الفرنكوفونية.",
      cols: {
        products: "المنتجات",
        platform: "المنصة والقنوات",
        company: "الشركة",
      },
      platformLinks: [
        { label: "الهندسة والأمان", href: "/architecture" },
        { label: "المعدات المرجعية المختبَرة", href: "/hardware" },
        { label: "شركاء التوزيع", href: "/partners" },
        { label: "المؤسسات والتكاملات", href: "/enterprise" },
      ],
      companyLinks: [
        { label: "عن استناد والتواصل", href: "/company" },
        { label: "بيان العلامة", href: "/company#manifesto" },
        { label: "أسعار ESTINAD Retail", href: "/products/retail/pricing" },
        { label: "ابدأ تجربة 14 يومًا", href: "/products/retail/trial" },
        { label: "احجز عرضًا مباشرًا", href: "/demo" },
      ],
      rights: "جميع الحقوق محفوظة.",
    },
    home: {
      hero: {
        eyebrow: "بنية برمجية للتجارة الواقعية",
        titleLine1: "برمجيات تجارة بمعايير عالمية،",
        titleLine2: "مُهندَسة للعمل الميداني الحقيقي.",
        titleTail: "لا تتوقف دون إنترنت. دقيقة إلى آخر دينار.",
        sub: "مثبّتة على أجهزتك الخاصة حتى لا يتوقف الصندوق عند انقطاع الإنترنت — مع ضبط صارم للنقد والمخزون على خادمك المحلي، ومسار اختياري للمتابعة السحابية والبيع عبر الإنترنت.",
        ctaPrimary: "ابدأ تجربة Retail لمدة 14 يومًا",
        ctaSecondary: "استعرض المنتجات",
        signals: [
          "100٪ دون إنترنت على حاسوبك الخاص",
          "ضبط الصندوق والمخزون على خادم المتجر",
          "العربية · الفرنسية · الإنجليزية أصيلة",
        ],
      },
      ladder: {
        eyebrow: "عمود هندسي واحد",
        title: "ابدأ على أجهزتك الخاصة. وتوسّع إلى السحابة حين تكون جاهزًا.",
        intro:
          "يحتفظ كل منتج من استناد بالسلطة التشغيلية داخل منشأتك. وتضيف السحابة المتابعة عن بُعد والحماية والبيع الإلكتروني دون أن تُعطّل نقطة البيع يومًا.",
        phases: [
          {
            step: "01",
            badge: "الأساس",
            title: "التشغيل المحلي في الموقع",
            body: "يدير حاسوبك خادم المتجر أو المطبخ أو المستودع 100٪ دون إنترنت. تُفحَص وتُسجَّل المبيعات والمرتجعات وفترات العمل والمخزون محليًا.",
          },
          {
            step: "02",
            badge: "المرافق",
            title: "المتابعة عن بُعد والبيع الهجين",
            body: "مزامنة أحادية الاتجاه تغذّي ESTINAD Central لمتابعة المالك من هاتفه، والنسخ الاحتياطي السحابي المشفّر (قيد الإطلاق)، والمتجر الإلكتروني المرتبط بالمخزون الفعلي.",
          },
          {
            step: "03",
            badge: "الأفق",
            title: "منصة التجارة السحابية",
            body: "توسّع في التجارة الإلكترونية والأسواق الإقليمية على النموذج المعياري نفسه — دون إعادة بناء عملياتك الميدانية.",
          },
        ],
      },
      products: {
        eyebrow: "منظومة المنتجات",
        title: "منتجات مركّزة مبنية على نواة معيارية واحدة.",
        body: "يصدر كل قطاع في تطبيقه المستقل — بعيدًا عن تعقيد الخيارات المكدّسة — ومبنيًّا على النواة التعاقدية ونظام التصميم نفسه.",
        cta: "قارن جميع المنتجات",
      },
      pillars: {
        eyebrow: "لماذا استناد",
        title: "مُهندَسة لإيقاف التسربات، لا لطباعة الإيصالات فقط.",
        body: "البرامج التقليدية تخسر النقد عند إغلاق فترة العمل وتتعطل مع ضعف الإنترنت. تفرض استناد قواعد صارمة مباشرة على خادمك المحلي.",
        items: [
          {
            title: "خادم محلي بلا توقف",
            body: "يعمل كل متجر أو مستودع على خادمه الخاص. افصل كابل الإنترنت: يستمر المسح الضوئي والبيع وطباعة الإيصالات دون أي انقطاع.",
          },
          {
            title: "نواة أوامر تعاقدية",
            body: "تمر الأسعار والخصومات والمرتجعات وإغلاق فترات العمل وحركات المخزون عبر نواة خادم واحدة — فلا تعديلات صامتة ولا مخزون غامض.",
          },
          {
            title: "رمز PIN وصلاحيات وإغلاق فترة العمل",
            body: "يعمل كل موظف بصلاحياته المحددة. تتطلب الخصومات والمرتجعات الحساسة موافقة المدير، وتُغلَق كل فترة عمل بمقارنة النقد المعدود بالمبلغ المتوقع.",
          },
          {
            title: "ترحيل سحابي أحادي الاتجاه",
            body: "لا تنتظر نقطة البيع أي خادم بعيد. تُرحَّل الأحداث المثبّتة محليًا تلقائيًا إلى ESTINAD Central فور عودة الاتصال.",
          },
        ],
        architectureCta: "اطّلع على الهندسة الكاملة ←",
      },
      flagship: {
        eyebrow: "متاح الآن · المنتج الرائد",
        title: "ضبط بلا تسرب للمتاجر ذات الطاقم.",
        body: "مصمَّم للسوبيريت، ومستحضرات التجميل، ومتاجر الملابس، والأنشطة متعددة الأصناف (موظفان فأكثر) حيث لا يقف المالك خلف الصندوق طوال اليوم.",
        notes: [
          "عدّ النقد عند إغلاق فترة العمل ومقارنته بالمبلغ المتوقع، مع تقريري X وZ",
          "كل حركة مخزون مرتبطة بطلب شراء أو استلام أو بيع أو جرد مسجَّل",
          "تجربة كاملة لمدة 14 يومًا على حاسوبك بنظام Windows مع ساعة إعداد أولى مرافَقة",
        ],
        primaryCta: "استكشف ESTINAD Retail",
        secondaryCta: "ابدأ تجربة 14 يومًا",
      },
      tracks: {
        eyebrow: "توسّع مع استناد",
        title: "مصمَّمة لشركاء التوزيع والعمليات المعقدة.",
        resellers: {
          badge: "شبكة الشركاء · 58 ولاية",
          title: "موزعو الإعلام الآلي ومعدات نقاط البيع",
          body: "احتفظ بنسبة 100٪ من أرباح المعدات والتركيب، واحصل على هامش فوري من التراخيص وعمولات سنوية على التجديد، وأدِر عملاءك من ESTINAD Control.",
          cta: "انضم إلى برنامج الشركاء ←",
        },
        enterprise: {
          badge: "امتدادات المؤسسات",
          title: "تكاملات الفروع المتعددة وموزعي الجملة",
          body: "تدير شبكة متاجر متعددة أو مستودع جملة بمتطلبات ربط محاسبي أو ERP أو ترحيل بيانات؟ يوفّر فريقنا الهندسي تكاملات محددة النطاق مبنية مباشرة على منصة استناد.",
          cta: "استكشف هندسة المؤسسات ←",
        },
      },
      finalCta: {
        eyebrow: "ابدأ بالتجربة العملية",
        title: "اختبر استناد على صندوق متجرك.",
        body: "ثبّت ESTINAD Retail على حاسوبك بنظام Windows لمدة 14 يومًا — المنتج كاملًا، دون بطاقة بنكية، مع ساعة إعداد أولى بالعربية أو الفرنسية.",
        primary: "ابدأ تجربة 14 يومًا",
        secondary: "احجز عرضًا",
      },
    },
    trial: {
      metaTitle: "تجربة 14 يومًا · ESTINAD Retail",
      metaDescription:
        "اطلب تجربتك الكاملة لمدة 14 يومًا لـ ESTINAD Retail على حاسوبك بنظام Windows. دون بطاقة بنكية، يصلك رابط التحميل عبر واتساب في يوم العمل نفسه.",
      eyebrow: "ESTINAD Retail · تجربة 14 يومًا",
      title: "اختبر الضبط بلا تسرب على حاسوبك الخاص.",
      intro:
        "المنتج كاملًا لمدة 14 يومًا، دون بطاقة بنكية ودون بريد إلكتروني إلزامي. أرسل بيانات متجرك لنرسل لك رابط التثبيت عبر واتساب في يوم العمل نفسه، مع جلسة إعداد أولى مرافَقة.",
      includedTitle: "ما تشمله تجربة 14 يومًا",
      included: [
        "تطبيق ESTINAD Retail الكامل والخادم المحلي للمتجر",
        "قراءة الباركود وطباعة الإيصالات 80 مم وإدارة فترات العمل وسجل المخزون",
        "رموز PIN وصلاحيات الموظفين وموافقات المدير وتقارير Z عند الإغلاق",
        "ساعة إعداد أولى عن بُعد بالعربية أو الفرنسية",
      ],
      reqsTitle: "الحد الأدنى للمعدات",
      reqs: [
        "حاسوب بنظام Windows 10 أو 11 (ذاكرة 4 جيغابايت كحد أدنى، يُنصَح بـ 8 جيغابايت)",
        "يعمل فورًا دون ملحقات — اربط قارئ الباركود USB وطابعة 80 مم والدرج متى شئت",
        "الإنترنت مطلوب مرة واحدة لتفعيل التجربة؛ البيع اليومي يعمل على حاسوبك الخاص",
      ],
      handoffNote:
        "لا تملك معدات بعد؟ اذكر ذلك عبر واتساب لنفحص معداتك الحالية أو نوجهك إلى مجموعة مرجعية مختبَرة.",
      form: {
        shop: "اسم المتجر",
        shopPlaceholder: "مثال: سوبيريت البركة",
        phone: "رقم واتساب",
        phonePlaceholder: "05 / 06 / 07 …",
        businessType: "نوع النشاط",
        businessTypes: [
          "سوبيريت / مواد غذائية",
          "مستحضرات التجميل وشبه الصيدلة",
          "الملابس والأحذية",
          "الإلكترونيات والملحقات",
          "الخردوات والأدوات المنزلية",
          "متجر متعدد الأصناف آخر",
        ],
        counters: "عدد الصناديق",
        counterOptions: ["صندوق واحد", "صندوقان إلى 3 صناديق", "4 صناديق فأكثر"],
        wilaya: "المدينة / الولاية",
        wilayaPlaceholder: "مثال: الجزائر، وهران، سطيف…",
        email: "البريد الإلكتروني (اختياري)",
        emailPlaceholder: "اختياري",
        submit: "اطلب رابط تجربة 14 يومًا",
        sending: "جارٍ الإرسال…",
        sentTitle: "تم تسجيل طلب التجربة.",
        sentBody:
          "سنرسل لك رابط تحميل ESTINAD Retail وموعد ساعة الإعداد الأولى عبر واتساب في يوم العمل نفسه (الأحد إلى الخميس).",
        whatsappCta: "واصل عبر واتساب مع رقم المرجع ←",
        whatsappPrefix: "مرحبًا استناد، طلبت تجربة ESTINAD Retail لمدة 14 يومًا",
        privacyNote: "تُستخدم بياناتك فقط لتسليم البرنامج ومرافقة تجربتك",
        privacyLink: "سياسة الخصوصية",
      },
    },
    retailPricing: {
      eyebrow: "ESTINAD Retail · النموذج التجاري",
      title: "ترخيص واحد لمتجرك. واشتراك سنوي يُبقيه في الخدمة.",
      body: "مصمَّم وفق الطريقة التي تشتري بها المتاجر في الجزائر برامجها: ترخيص أولي لخادم متجرك وصناديقه، واشتراك سنوي يُبقي البرنامج مرخَّصًا ومحدَّثًا ومدعومًا.",
      licenceLabel: "01 · ترخيص برمجي يُدفع مرة واحدة",
      licenceTitle: "متجرك جاهز للعمل",
      licenceSub: "لكل خادم متجر + لكل صندوق إضافي",
      licencePoints: [
        "مثبّت على حاسوبك الخاص بنظام Windows — صندوقك وقاعدة بياناتك يبقيان في متجرك",
        "تبقى بيانات مبيعاتك ومخزونك على حاسوبك",
        "مرافقة ساعة الإعداد الأولى عن بُعد بالعربية أو الفرنسية",
        "دون احتكار معدات: استخدم حاسوبك وقارئ الباركود وطابعة 80 مم الحالية",
      ],
      planLabel: "02 · الاشتراك السنوي",
      planTitle: "الترخيص والتحديثات والدعم",
      planSub: "تجديد سنوي بعد السنة الأولى",
      planPoints: [
        "تحديثات البرنامج وإصلاحاته",
        "دعم عبر واتساب والهاتف (الأحد–الخميس، 9:00–17:00، بالعربية والفرنسية)",
        "نسخ احتياطية محلية مجدولة، يُتحقَّق منها قبل كل استعادة",
        "تجديد ترخيص خادم المتجر والصناديق",
      ],
      lapseTitle: "تنبيه مسبق قبل أي توقف.",
      lapseBody:
        "ينبّهك البرنامج قبل انتهاء اشتراكك، ثم يمنحك مهلة إضافية. وتكتمل دائمًا أي عملية بيع بدأت، وتبقى بياناتك على حاسوبك.",
      pilotBadge: "عرض التجربة الريادية H1",
      pilotNote:
        "يجري تثبيت الشرائح السعرية النهائية بالدينار الجزائري مع أولى المتاجر التجريبية. تحصل المتاجر الريادية الأولى (موظفان فأكثر) على شروط تفضيلية للسنة الأولى مقابل مشاركة ملاحظاتها الميدانية.",
      ctaTrial: "ابدأ تجربة 14 يومًا",
      ctaQuote: "اطلب تسعيرة التجربة الريادية",
      detailsLink: "اطّلع على تفاصيل النموذج التجاري والأسئلة الشائعة ←",
      faqTitle: "أسئلة حول التراخيص والأسعار",
      faqs: [
        {
          q: "لماذا ترخيص أولي مع اشتراك سنوي؟",
          a: "يجهّز الترخيصُ متجرك: الخادم وكل صندوق. أما الاشتراك السنوي فيُبقي الترخيص ساريًا ويغطي العمل المستمر بعد التثبيت: التحديثات والإصلاحات والدعم عبر واتساب والهاتف.",
        },
        {
          q: "ماذا يحدث إذا لم أجدّد الاشتراك السنوي؟",
          a: "ينبّهك البرنامج قبل تاريخ الانتهاء، ثم يمنحك مهلة إضافية. وتكتمل دائمًا أي عملية بيع بدأت. وبعد انقضاء المهلة يُقفل الصندوق حتى التجديد، وتبقى بياناتك على حاسوبك طوال الوقت.",
        },
        {
          q: "كيف أُسدّد وأحصل على الترخيص؟",
          a: "الدفع بتحويل بنكي أو نقدًا أو بشيك عند التفعيل. يصدر مفتاح الترخيص المرتبط بجهازك عبر ESTINAD Control في يوم العمل نفسه، أو عن طريق موزع محلي شريك.",
        },
        {
          q: "هل يجب شراء المعدات من استناد؟",
          a: "لا. استناد شركة برمجيات 100٪. استخدم حاسوبك بنظام Windows 10/11 وقارئ الباركود USB وطابعة 80 مم، أو اطلب مجموعة مرجعية مختبَرة عبر أحد شركائنا المحليين.",
        },
      ],
    },
    architecture: {
      metaTitle: "الهندسة والأمان · استناد",
      metaDescription:
        "كيف تُهندِس استناد برمجيات المتاجر: خادم واحد داخل متجرك، ونواة أوامر تعاقدية، وتتبّع كامل برمز PIN والصلاحيات.",
      eyebrow: "الهندسة والأمان",
      title: "خادم واحد في متجرك. كل إجراء مُراجَع ومسجَّل.",
      intro:
        "تترك معظم البرمجيات كل صندوق يعمل منفردًا دون أي سجل لمن غيّر ماذا. أما استناد فتمرّر كل صندوق وكل جهاز عبر خادم محصّن داخل متجرك، يراجع كل إجراء ويسجّله.",
      primaryCta: "ابدأ تجربة Retail لمدة 14 يومًا",
      secondaryCta: "استعرض المنتجات",
      diagramEyebrow: "بنية النظام",
      diagramTitle: "كاتب واحد لكل حقيقة. وكل صندوق يمرّ عبره.",
      diagramIntro:
        "خادم متجرك هو المرجع الوحيد لكل صندوق وجهاز لوحي وشاحنة. تُراجَع كل عملية بيع ومرتجع وجرد وتُسجَّل فيه مرة واحدة، ويرى كل جهاز متصل النتيجة.",
      nodes: {
        counter: {
          title: "الصناديق والمطبخ والشاحنات",
          items: [
            "صناديق Windows على الشبكة المحلية وشاحنات Android",
            "دخول برمز PIN وصلاحيات محددة لكل دور",
            "طباعة حرارية USB/LAN وقراءة باركود",
          ],
        },
        host: {
          title: "الخادم المحلي في الموقع (حاسوبك)",
          items: [
            "قاعدة بيانات محلية مستقلة",
            "نواة أوامر تعاقدية (/api/cmd/submit)",
            "عمليات محمية من التكرار وسجل تدقيق شامل",
          ],
        },
        cloud: {
          title: "أجهزة المدير والمخزون",
          items: [
            "هواتف وأجهزة لوحية مقترنة بشبكة المتجر",
            "لوحة متابعة ومخزون يتحدّثان مع كل بيع مسجَّل",
            "الصلاحيات تحدّد ما يراه كل شخص",
          ],
        },
      },
      arrows: {
        lan: "شبكة المتجر (LAN)",
        relay: "تحديثات فورية عبر شبكة المتجر",
      },
      invariantsEyebrow: "ضمانات هندسية",
      invariantsTitle: "خمس قواعد هندسية مفروضة داخل الكود.",
      invariantsIntro:
        "ليست وعودًا تسويقية على شرائح عرض — بل قواعد بنيوية مفروضة على كل تطبيق تجاري في استناد.",
      invariants: [
        {
          title: "1. نواة أوامر تعاقدية",
          body: "تُنفَّذ كل عملية حساسة (بيع، إرجاع، استلام مخزون، إغلاق فترة عمل، إدارة مستخدم) داخل معاملة ذرّية واحدة مع سجل التدقيق وحدث المزامنة.",
        },
        {
          title: "2. حماية كاملة من التكرار (Idempotency)",
          body: "يحمل كل أمر معرّفًا فريدًا وبصمة محتوى؛ فلا يؤدي ضعف الشبكة أو النقر المزدوج أبدًا إلى تكرار فاتورة أو خصم المخزون مرتين.",
        },
        {
          title: "3. عزل صارم بين المنتجات والبيانات",
          body: "تشترك Retail وRestaurant وDistribution في الوحدات الأساسية مع احتفاظ كل منتج بتطبيقه المستقل ومنفذه وقاعدة بياناته المعزولة.",
        },
        {
          title: "4. حقوق ترخيص لا تُعطّل العمل",
          body: "تُفحَص حقوق الترخيص الموقّعة محليًا على الخادم؛ فلا يؤدي انقطاع الاتصال أو انتهاء الصلاحية أبدًا إلى إيقاف فترة عمل مفتوحة.",
        },
        {
          title: "5. محوّلات إقليمية معيارية",
          body: "تُفصَل قواعد الضرائب وتنسيق العملة ووسائل الدفع خلف محوّلات معيارية — مصمَّمة بعمق للجزائر أولًا ومهيَّأة للتوسع في المنطقة.",
        },
      ],
      securityEyebrow: "الضبط التشغيلي",
      securityTitle: "مصمَّمة لوقف تسرب النقد والمخزون داخليًا.",
      securityPoints: [
        "يسجّل كل موظف دخوله برمز PIN شخصي وصلاحيات محددة — دون مشاركة حساب المدير على الصندوق",
        "ترتبط موافقات المدير تشفيريًا بالعملية أو الخصم أو الإرجاع المحدد",
        "يقارن إغلاق فترة العمل النقد المعدود بالمبلغ المتوقع، ويسجّل تقرير Z أي فرق",
        "ترتبط كل حركة في المخزون باستلام شراء أو بيع أو إرجاع أو جرد موثّق",
        "نسخ احتياطي محلي مجدول تلقائيًا مع فحص السلامة قبل الاستعادة",
      ],
      ctaTitle: "تحقّق من الهندسة على جهازك بنفسك.",
      ctaBody:
        "ثبّت ESTINAD Retail لمدة 14 يومًا، وأضف صندوقًا ثانيًا لتتأكد بنفسك من كل تفصيل.",
    },
    enterprise: {
      metaTitle: "المؤسسات وامتدادات المنصة · استناد",
      metaDescription:
        "نشر متعدد الفروع وتكاملات محاسبية وERP وامتدادات معيارية مموَّلة تُبنى مباشرة على منصة استناد.",
      eyebrow: "هندسة المؤسسات",
      title: "وسّع منصة استناد لتلائم العمليات المعقدة.",
      intro:
        "استناد شركة منتجات تقنية — وليست وكالة برمجة حسب الطلب. وعندما تحتاج شبكات البيع متعددة الفروع أو موزّعو الجملة إلى تكاملات تتجاوز منظومتنا القياسية، يبنيها مهندسونا مباشرة على نواة استناد.",
      boundaryTitle: "قاعدتنا الهندسية للشركات",
      boundaryBody:
        "لا ننشئ نسخًا متفرعة معزولة تتعطل مع التحديث التالي. كل تكامل أو وحدة مموَّلة تلتزم بالبنية المعيارية لاستناد وتواصل تلقّي التحديثات الأساسية.",
      whatTitle: "ما نقدّمه لحسابات المؤسسات",
      whatItems: [
        {
          title: "نشر محدَّد النطاق وترحيل البيانات",
          body: "استيراد منظم للكتالوجات، وتسوية أرصدة المخزون الافتتاحية، وهندسة الشبكة المحلية، وتدرّج الإطلاق للفروع والمستودعات.",
        },
        {
          title: "تكاملات المحاسبة والـ ERP وشركات التوصيل",
          body: "روابط معيارية تصل خادم متجرك بتصدير المحاسبة أو نظام الـ ERP أو شركات الشحن المحلية.",
        },
        {
          title: "وحدات أساسية مموَّلة",
          body: "سرّع إضافة قدرة تجارية ذات أولوية مباشرة ضمن خارطة طريق المنصة — باختبارات كاملة وتحديثات مضمونة دون ديون تقنية.",
        },
      ],
      notTitle: "ما نمتنع عنه عن قصد",
      notItems: [
        "بناء مواقع تسويقية خارج مجالنا أو مشاريع وكالات برمجية متفرقة",
        "نسخ خاصة منفصلة تحرم مؤسستك من تحديثات الأمان والامتثال",
        "استشارات مفتوحة بالساعة دون مخرج تشغيلي واضح ومحدَّد",
      ],
      formEyebrow: "تحديد نطاق التكامل",
      formTitle: "أخبرنا عن طبيعة عملياتك.",
      formIntro:
        "شاركنا عدد الفروع وأدواتك الحالية وهدف التكامل، وسنردّ خلال يوم عمل واحد بتقييم صريح ونطاق واضح.",
      asideTitle: "كيف تسير مرحلة التأطير",
      aside: [
        "1. مكالمة هندسية وتشغيلية (30 دقيقة) للتحقق من الملاءمة",
        "2. وثيقة نطاق ثابت بمخرجات وجدول زمني واضحين",
        "3. تسليم مباشر فوق إصدارات استناد القياسية دون نسخ معزولة",
      ],
      form: {
        name: "الاسم الكامل",
        company: "اسم الشركة / المجموعة",
        phone: "الهاتف / واتساب",
        email: "البريد المهني (اختياري عند إدخال الهاتف)",
        scope: "الاحتياج الرئيسي",
        scopes: [
          "نشر Retail لعدة فروع",
          "نشر مستودع Distribution + شاحنات",
          "تكامل محاسبي / ERP",
          "تمويل وحدة معيارية على المنصة",
          "ترحيل بيانات ومراجعة هندسية",
        ],
        sites: "عدد الفروع أو الشاحنات",
        wilaya: "الولاية الرئيسية / الدولة",
        currentTools: "البرنامج المحاسبي أو الـ ERP أو الكاشير الحالي",
        message: "المتطلبات التشغيلية",
        messagePlaceholder: "صِف سير العمل وحجم العمليات والأنظمة المطلوب ربطها…",
        submit: "اطلب مراجعة هندسية",
        sending: "جارٍ الإرسال…",
        sentTitle: "تم تسجيل طلب المؤسسة.",
        sentBody: "سيراجع فريقنا الهندسي متطلباتك ويتواصل معك خلال يوم عمل واحد.",
        privacyNote: "تُستخدم حصريًا لتقييم النطاق التقني لطلبك",
        privacyLink: "سياسة الخصوصية",
      },
    },
    hardware: {
      metaTitle: "المعدات المرجعية المختبَرة · استناد",
      metaDescription:
        "استناد شركة برمجيات 100٪. استخدم حاسوب Windows والطابعة الحرارية وقارئ الباركود لديك، أو اطلب مجموعة مرجعية مختبَرة عبر شريك محلي.",
      eyebrow: "معدات مرجعية · دون احتكار",
      title: "استخدم حاسوبك الحالي، أو اعتمد مجموعة مرجعية مختبَرة.",
      intro:
        "لا تحتفظ استناد بأي مخزون معدات ولا تفرض أجهزة مغلقة. شغّل استناد على حواسيب Windows 10/11 وملحقات ESC/POS القياسية — أو اطلب مجموعة جاهزة مع التركيب عبر شبكة شركائنا المحليين.",
      policyNote:
        "شفافية كاملة: تنشر استناد مواصفات مرجعية مختبَرة عمليًا وليست شهادات اعتماد معدات. توريد الأجهزة وضمانها يعودان للشركاء المحليين.",
      primaryCta: "تحقّق من معداتي الحالية",
      secondaryCta: "اطلب مجموعة والتركيب",
      navLinks: [
        { label: "المجموعات المرجعية", href: "/hardware" },
        { label: "فحص التوافق", href: "/hardware/compatibility" },
        { label: "طلب مجموعة وتركيب", href: "/hardware/quote" },
      ],
      kitsEyebrow: "مجموعات مرجعية مختبَرة",
      kitsTitle: "معدات قياسية متوفرة محليًا لكل منتج من استناد.",
      kits: [
        {
          badge: "ESTINAD Retail",
          title: "مجموعة صندوق واحد",
          audience: "السوبيريت ومستحضرات التجميل والملابس والمتاجر متعددة الأصناف",
          specs: [
            "حاسوب Mini PC أو All-in-One بنظام Windows 10/11 (8 جيغابايت RAM وقرص SSD)",
            "طابعة إيصالات حرارية 80 مم USB/LAN بمعيار ESC/POS",
            "قارئ باركود USB 1D/2D + درج نقود RJ11",
          ],
          cta: "اطلب هذه المجموعة ←",
          href: "/hardware/quote?kit=retail-counter-kit",
        },
        {
          badge: "ESTINAD Retail · عدة صناديق",
          title: "خادم المتجر + صناديق إضافية",
          audience: "المتاجر التي تشغّل 2 إلى 3 صناديق على شبكة محلية",
          specs: [
            "حاسوب خادم مخصّص موصول بكابل شبكة (يُنصَح بمزوّد طاقة UPS)",
            "صندوق أو صندوقان إضافيان بنظام Windows على الشبكة نفسها",
            "طابعة 80 مم وقارئ باركود ودرج نقود لكل صندوق",
          ],
          cta: "اطلب دراسة متعددة الصناديق ←",
          href: "/hardware/quote?kit=multi-site-rollout",
        },
        {
          badge: "ESTINAD Restaurant",
          title: "مجموعة الصندوق + المطبخ",
          audience: "المقاهي والوجبات السريعة والمخابز والمطاعم بنظام الدفع المسبق",
          specs: [
            "شاشة لمس Windows 10/11 على الصندوق",
            "طابعة إيصالات 80 مم للصندوق + طابعة طلبات شبكة للمطبخ",
            "درج نقود RJ11 يُفتح تلقائيًا عند التحصيل النقدي",
          ],
          cta: "اطلب مجموعة المطعم ←",
          href: "/hardware/quote?kit=restaurant-counter-kit",
        },
        {
          badge: "ESTINAD Distribution + Van",
          title: "مجموعة المستودع + شاحنات البيع",
          audience: "موزّعو الجملة والمستودعات وأساطيل البيع المتنقل",
          specs: [
            "حاسوب إدارة المستودع بنظام Windows (شبكة سلكية + UPS)",
            "هاتف أو جهاز لوحي Android متين لكل شاحنة (ESTINAD Van)",
            "طابعة حرارية متنقلة Bluetooth بعرض 80 مم لكل شاحنة",
          ],
          cta: "اطلب مجموعة المستودع والشاحنات ←",
          href: "/hardware/quote?kit=inventory-kit",
        },
      ],
      rulesEyebrow: "مبادئ المعدات",
      rulesTitle: "لماذا نرفض احتكار الأجهزة.",
      rules: [
        {
          title: "احتفظ بما يعمل لديك",
          body: "تملك بالفعل حاسوب Windows أو قارئ باركود أو طابعة حرارية؟ افحص توافقها أولًا قبل شراء أي قطعة جديدة.",
        },
        {
          title: "استبدال فوري محليًا",
          body: "طابعات ESC/POS وقارئات الباركود القياسية متوفرة ويمكن استبدالها في أي ولاية في اليوم نفسه.",
        },
        {
          title: "تركيب عبر شريك محلي",
          body: "يتولى الشركاء المحليون التمديدات وتعريف الطابعات والتركيب الميداني لتبدأ البيع بسلاسة.",
        },
      ],
    },
    partners: {
      metaTitle: "شركاء التوزيع والمعدات · استناد",
      metaDescription:
        "شارك استناد في 58 ولاية. احتفظ بـ 100٪ من أرباح المعدات والتركيب، واحصل على هوامش برمجية متكررة، وأدِر التراخيص عبر ESTINAD Control.",
      eyebrow: "برنامج الشركاء · 58 ولاية",
      title: "بع برمجيات تجارة بمعايير عالمية إلى جانب معداتك.",
      intro:
        "تبقى استناد 100٪ برمجيات ليتولى موزعو الإعلام الآلي ومعدات نقاط البيع توريد الأجهزة والتركيب الميداني والعلاقة المباشرة مع العملاء في كل ولاية.",
      economicsEyebrow: "عائد الشراكة",
      economicsTitle: "مصمَّم لربحية الموزع منذ العميل الأول.",
      economics: [
        {
          title: "100٪ من أرباح المعدات والتركيب",
          body: "لا نبيع أجهزة. أنت تورّد الحواسيب والطابعات والقارئات والتركيب الميداني وتحتفظ بكامل هامشها.",
        },
        {
          title: "هامش فوري + عمولات تجديد سنوية",
          body: "هامش جملة مباشر على التراخيص الأولية (هدف 25–35٪) إلى جانب عمولة متكررة عند كل تجديد سنوي.",
        },
        {
          title: "بوابة الشركاء ESTINAD Control",
          body: "أنشئ التراخيص، وفعّل النسخ التجريبية، وتابع مواعيد التجديد لعملائك من بوابة تشغيلية واحدة.",
        },
        {
          title: "مكالمات طوارئ أقل",
          body: "بنية محلية مستقرة ونواة تعاقدية تعني أعطالًا أقل وعملاء راضين يعزّزون سمعتك في ولايتك.",
        },
      ],
      whoEyebrow: "من نبحث عنه",
      whoTitle: "الشركاء الأنسب في الجزائر والمنطقة",
      whoPoints: [
        "بائعو معدات نقاط البيع (Mini PC، طابعات حرارية، أدراج نقود، قارئات باركود)",
        "مقدّمو خدمات الإعلام الآلي والتركيب للمتاجر والمقاهي وموزعي الجملة",
        "مكاملو الأنظمة الذين ينشرون حلول المتاجر متعددة الصناديق والمستودعات",
      ],
      formEyebrow: "طلب الانضمام كشريك",
      formTitle: "انضم إلى شبكة موزّعي استناد.",
      formIntro:
        "أخبرنا بولايتك ومعداتك وشريحة عملائك. نضم الشركاء الإقليميين المؤسسين مباشرة.",
      asideTitle: "الخطوات التالية",
      aside: [
        "1. مكالمة مباشرة لعرض المنتج والهوامش والنطاق الجغرافي",
        "2. ترخيص تجريبي للشريك لاختبار البرنامج على معداتك",
        "3. تفعيل حساب ESTINAD Control مع أولى عمليات التركيب",
      ],
      form: {
        name: "الاسم الكامل",
        company: "اسم الشركة / المحل",
        phone: "رقم واتساب",
        email: "البريد الإلكتروني (اختياري عند إدخال الهاتف)",
        partnerType: "تصنيف الشريك",
        types: [
          "موزع معدات نقاط البيع",
          "مركّب ومقدّم صيانة إعلام آلي",
          "مكامل أنظمة / مستشار ERP",
          "موزع إقليمي",
        ],
        territory: "الولاية / المنطقة المغطاة",
        segment: "نوع العملاء الرئيسيين (تجزئة، مقاهٍ، جملة…)",
        message: "نبذة عن حجم نشاطك والمعدات التي توفرها",
        submit: "إرسال طلب الشراكة",
        sending: "جارٍ الإرسال…",
        sentTitle: "تم استلام طلب الشراكة.",
        sentBody:
          "سنراجع ملفك ونتواصل معك عبر واتساب أو البريد الإلكتروني خلال يومي عمل.",
        privacyNote: "تُستخدم حصريًا لدراسة طلب الشراكة",
        privacyLink: "سياسة الخصوصية",
      },
    },
    company: {
      metaTitle: "عن الشركة والتواصل · استناد",
      metaDescription:
        "استناد شركة تقنية تقودها المنتجات، تُهندِس برمجيات تجارة بمعايير عالمية انطلاقًا من الجزائر نحو شمال إفريقيا والشرق الأوسط.",
      eyebrow: "عن استناد",
      title: "هندسة ركائز تشغيلية صلبة للتجارة الواقعية.",
      intro:
        "استناد — الركيزة التي يعتمد عليها العمل بثقة — شركة برمجيات تقودها المنتجات، وُلدت في الجزائر لحل معضلة حقيقية: متاجر كثيرة تعمل بالدفتر أو بآلة تسجيل بسيطة أو ببرامج يتسرب منها النقد والمخزون دون أي سجل لمن غيّر ماذا.",
      manifesto: {
        eyebrow: "ESTINAD — بيان العلامة",
        title: "نبني الجيل القادم من البرمجيات التشغيلية.",
        paragraphs: [
          "يدخل عالم البرمجيات مرحلة جديدة. فالذكاء الاصطناعي والأنظمة المترابطة والتطور المتسارع في هندسة البرمجيات تعيد تشكيل طريقة عمل الشركات وكيفية بناء الحلول التقنية.",
          "تفتح هذه التحولات آفاقاً جديدة، لكنها ترفع أيضاً سقف التوقعات فيما يتعلق بالوضوح والموثوقية والبساطة. في ESTINAD، نبني الجيل القادم من البرمجيات التشغيلية؛ منتجات مصممة بعناية وهندسة متقنة تساعد الشركات على إدارة عملياتها، واتخاذ قرارات أفضل، والنمو بثقة.",
          "نؤمن بأن البرمجيات المتميزة ليست مجرد مجموعة من الخصائص والوظائف، بل هي أساس تعتمد عليه الشركات في أعمالها اليومية. لذلك، نجعل جودة الهندسة، ودقة التصميم، والموثوقية التشغيلية ركائز أساسية في كل ما نبنيه.",
          "نعتمد نهجاً قائماً على تطوير المنتجات. فنحن نبني حلولاً متخصصة تعالج احتياجات الأعمال الحقيقية، مع مواصلة تطوير التقنيات والهندسة التي تقف وراءها.",
          "طموحنا هو تقديم برمجيات بمعايير عالمية للشركات التي تصنع ملامح المستقبل، انطلاقاً من الجزائر، وبامتداد يتجاوز حدودها.",
        ],
        closing: "ESTINAD — نبني الجيل القادم من البرمجيات التشغيلية.",
        signoff: "معايير عالمية. صناعة جزائرية. برمجيات يُعتمد عليها.",
      },
      meaningEyebrow: "مسارنا",
      meaningTitle: "رسوخ عميق في الجزائر أولًا. ونواة معيارية للتوسع الإقليمي.",
      meaningBody:
        "تشترك منتجاتنا — Retail وRestaurant وDistribution + Van وCentral — في نواة هندسية واحدة ونظام تصميم منضبط وجودة أصيلة بالعربية والفرنسية والإنجليزية.",
      principles: [
        {
          title: "انضباط المنتج",
          body: "نبني منتجات مركّزة وقابلة للتكرار — لا حزمًا مكدّسة ولا مشاريع مخصصة متفرقة.",
        },
        {
          title: "البرهان قبل الادعاء",
          body: "كل عبارة على هذا الموقع ترتبط بكود فعلي. افصل كابل الشبكة واختبرها بنفسك.",
        },
        {
          title: "إتقان بثلاث لغات",
          body: "العربية والفرنسية لغتان أساسيتان على قدم المساواة مع الإنجليزية في كل شاشة وإيصال وتقرير.",
        },
      ],
      contactEyebrow: "تواصل مباشر",
      contactTitle: "تحدّث مع فريق استناد.",
      contactIntro:
        "لديك سؤال حول تجربة ريادية أو شراكة أو توافق منتج؟ راسلنا مباشرة وسنردّ خلال يوم عمل واحد.",
      directTitle: "قنوات مباشرة",
      direct: [
        { label: "المبيعات والاستفسارات", value: "hello@estinad.com", href: "mailto:hello@estinad.com" },
        { label: "الدعم الفني", value: "support@estinad.com", href: "mailto:support@estinad.com" },
        { label: "أوقات العمل", value: "الأحد – الخميس، 09:00 – 17:00" },
        { label: "المقر", value: "الجزائر · إعداد عن بُعد في جميع الولايات" },
      ],
      form: {
        name: "الاسم الكامل",
        company: "اسم المتجر أو الشركة",
        phone: "الهاتف / واتساب",
        email: "البريد الإلكتروني (اختياري عند إدخال الهاتف)",
        reason: "الموضوع",
        reasons: [
          "تجربة أو إطلاق ريادي لـ ESTINAD Retail",
          "استفسار حول Restaurant أو Distribution",
          "شراكة توزيع",
          "تكامل مؤسسي",
          "سؤال عام",
        ],
        message: "الرسالة",
        messagePlaceholder: "كيف يمكننا مساعدتك؟",
        submit: "إرسال الرسالة",
        sending: "جارٍ الإرسال…",
        sentTitle: "تم استلام رسالتك.",
        sentBody: "شكرًا لك. سيتواصل معك فريقنا خلال يوم عمل واحد.",
        privacyNote: "تُستخدم فقط للرد على رسالتك",
        privacyLink: "سياسة الخصوصية",
      },
    },
    demo: {
      metaTitle: "احجز عرضًا مباشرًا · استناد",
      metaDescription:
        "احجز عرضًا مباشرًا لـ ESTINAD Retail أو Restaurant أو Distribution + Van أو Central بالعربية أو الفرنسية.",
      eyebrow: "عرض عملي مباشر",
      title: "شاهد استناد تعمل على سيناريوهات حقيقية.",
      intro:
        "تفضّل مشاهدة جولة عملية قبل التثبيت؟ اترك رقم واتساب والمنتج المطلوب لنحدّد عرضًا مباشرًا مدته 20 دقيقة بالعربية أو الفرنسية.",
      asideTitle: "ماذا نعرض في 20 دقيقة",
      aside: [
        "عملية بيع مباشرة على صندوقين في الوقت نفسه",
        "إغلاق فترة عمل بتقرير Z وموافقة المدير وسجل حركات المخزون",
        "فحص توافق معداتك وخطة تركيب واضحة لنشاطك",
      ],
      preferTitle: "تريد تجربة Retail مباشرة؟",
      preferBody:
        "ابدأ تجربة 14 يومًا الكاملة على حاسوبك بنظام Windows فورًا — أو راسلنا على",
      email: "hello@estinad.com",
      form: {
        name: "الاسم الكامل",
        company: "اسم المتجر أو الشركة",
        phone: "رقم واتساب",
        email: "البريد الإلكتروني (اختياري)",
        product: "المنتج المطلوب",
        products: [
          "ESTINAD Retail (المتاجر والسوبيريت)",
          "ESTINAD Restaurant (المقاهي والمطاعم)",
          "ESTINAD Distribution + Van (موزّعو الجملة)",
          "ESTINAD Central (قيد التطوير)",
          "عدة فروع / المؤسسات",
        ],
        wilaya: "المدينة / الولاية",
        branches: "عدد الصناديق أو الشاحنات",
        message: "هل هناك نقطة محددة تودّ رؤيتها؟",
        messagePlaceholder: "مثال: جرد بالباركود، صندوقان على شبكة محلية، فوترة الشاحنات…",
        submit: "احجز العرض المباشر",
        sending: "جارٍ الإرسال…",
        sentTitle: "تم استلام طلب العرض.",
        sentBody:
          "سنتواصل معك عبر واتساب خلال يوم عمل واحد لتأكيد موعد العرض (20 دقيقة).",
        whatsappCta: "أكّد الموعد أسرع عبر واتساب ←",
        whatsappPrefix: "مرحبًا استناد، طلبت عرضًا مباشرًا للمنتج",
        privacyNote: "تُستخدم فقط لتنسيق موعد العرض",
        privacyLink: "سياسة الخصوصية",
      },
    },
  },
};
