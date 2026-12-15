/** Interface copy added for the v3 site: chrome, home sections and the workflow. */
export const uiEn = {
  skip: "Skip to content",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  mainNav: "Main",
  theme: { label: "Theme", light: "Light", dark: "Dark", system: "Auto" },
  locale: { label: "Language", short: { en: "EN", fr: "FR", ar: "ع" } },
  drawer: { products: "Products", explore: "Explore", secondaryCta: "Book a demo" },
  home: {
    productLine: {
      eyebrow: "The product line",
      title: "One focused product per kind of business.",
      body: "Each product runs on your own PC first and says plainly where it stands.",
      swipeHint: "Swipe to see all five",
    },
    flagship: {
      eyebrow: "Available today",
      title: "ESTINAD Retail runs the counter of a shop on a PC in the shop.",
      body: "Sell, receive deliveries, count stock and close the day, with or without internet.",
      cta: "See ESTINAD Retail",
    },
    principle: {
      eyebrow: "Offline first",
      title: "Your shop keeps working when the line drops.",
    },
    workflow: {
      eyebrow: "How stock moves",
      title: "From the supplier to the end of the day, in five screens.",
      cta: "See each step in ESTINAD Retail",
    },
    equipment: {
      eyebrow: "Equipment and setup",
      title: "Use what you have, or ask us for a tested kit.",
      body: "We check your PC, printer and scanner with ESTINAD Retail, or quote a kit and a setup date. No cart, no surprise.",
      primary: "Check my equipment",
      secondary: "See the kits",
    },
  },
  workflow: {
    step: "Step",
    of: "of",
    alts: {
      purchase: "A purchase order in ESTINAD Retail with its supplier, its status and the cost of each line",
      receive: "A purchase order being received line by line, with the lines still to receive",
      stock: "Stock levels grouped by status, with out-of-stock and low-stock items first",
      sell: "Product tiles on the till with out-of-stock and low-stock flags",
      understand: "The dashboard with the day's revenue and the items that need attention",
      till: "The current order on the ESTINAD Retail till, ready to pay",
    },
  },
  retail: {
    seeAllQuestions: "All questions",
    pricingNote: "Prices excl. tax. One shop, one server, one counter included.",
  },
  pricingPage: {
    pilot: "Running a pilot with several shops? Talk to us about a pilot price.",
    faqTitle: "Pricing questions",
  },
  form: { reference: "Your reference", sending: "Sending…" },
  partners: {
    who: "Who it is for",
    does: "What the partner does",
    provides: "What ESTINAD provides",
    commercial: "Commercial terms and training",
  },
  statusSuffix: { available: "Available", beta: "Beta", development: "In development", coming_soon: "Coming soon", planned: "Planned" },
};

export type UiCopy = typeof uiEn;
