/** Copy for the ESTINAD Retail product page. */
export const retailLandingEn = {
  hero: {
    status: "Available now",
    title: "Every sale, every product, every till. Under control.",
    body: "ESTINAD Retail runs your tills, stock and staff from one server in your own shop. Every sale is checked and recorded there, so you can explain every number in your stock.",
    primaryCta: "Start the 14-day trial",
    secondaryCta: "See pricing",
    requirements: "Windows 10 or 11 PC. No card needed. Remote setup included.",
    tillAlt: "The ESTINAD Retail till with a cart of seven grocery items totalling 1,865 DA",
    dashboardAlt: "The ESTINAD Retail dashboard with today's revenue, orders and items that need attention",
    notes: [
      "The sale is settled on your shop's PC",
      "Low and out-of-stock items are flagged on the till",
    ],
  },
  facts: [
    { title: "On your own PC", body: "Your sales and stock live on a server in your shop." },
    { title: "14 days, the full product", body: "No card. We help you through the first hour." },
    { title: "Arabic, French, English", body: "Switch language at the counter. Arabic reads right to left." },
    { title: "Setup and support", body: "Remote setup everywhere. WhatsApp and phone, Sunday to Thursday." },
  ],
  offline: {
    title: "One Team. One System.",
    titleRest: "Everything in Sync.",
    body: "Every POS terminal and employee device works with your in-store server, connecting sales, inventory, and management in one unified system. Cashiers process sales seamlessly, stock managers track product movements from their tablets, and store managers get a clear view of daily operations.",
    server: "Store server",
    chapters: ["Checkout", "Delivery"],
    people: {
      cashier: {
        initial: "S",
        name: "Samir",
        role: "Till 1",
      },
      cashier2: {
        initial: "A",
        name: "Amine",
        role: "Till 2",
      },
      stock: {
        initial: "K",
        name: "Karim",
        role: "Stock",
      },
      manager: {
        initial: "N",
        name: "Nabil",
        role: "Manager",
      },
    },
    chips: {
      salePaid: "Sale paid",
      saleRecorded: "Sales recorded",
      stockDown: "Stock updated",
      revenue: "Revenue updated",
      received: "Delivery received",
      stockRecorded: "Stock movement recorded",
      readyToSell: "Ready to sell",
    },
    steps: [
      {
        who: "Cashiers · counter tills",
        body: "Several tills sell at the same time. Each sale is checked against stock and recorded on the store server.",
      },
      {
        who: "Stock · tablet",
        body: "Counts the shelves and receives deliveries against the purchase order. Stock is updated in one place.",
      },
      {
        who: "Manager · phone",
        body: "Sees revenue and orders change as sales are recorded.",
      },
      {
        who: "Store server",
        body: "The PC in your store coordinates every till and device and keeps one record of sales and stock.",
      },
    ],
    caption: "An illustration of how ESTINAD Retail runs a store, not a screen recording. Tablets and phones pair with the store server, and roles decide what each person sees.",
  },
  day: {
    title: "Four moments in a shop's day.",
    intro: "What changes when the counter runs on your own server.",
    withoutLabel: "With paper and a basic cash register",
    withLabel: "With ESTINAD Retail",
    rows: [
      {
        moment: "The midday rush",
        without: "One till, a long queue, sales written on paper.",
        with: "A second till opens on another PC. Both sell from the same stock.",
      },
      {
        moment: "A delivery arrives",
        without: "A paper list, entered when there is time.",
        with: "Receive it against the purchase order. Each item becomes a recorded stock movement.",
      },
      {
        moment: "The evening count",
        without: "The cash is counted and the gap stays a mystery.",
        with: "Count the drawer at close. The Z report shows the difference.",
      },
      {
        moment: "A number looks wrong",
        without: "Nobody knows who changed it.",
        with: "Open the item and see each sale, return, delivery and count behind it.",
      },
    ],
    footnote: "Illustrative. It describes how the product works, not a particular customer.",
  },
  features: {
    title: "From Purchase Order to Final Sale.",
    intro: "A Complete Retail Workflow.",
    lead: "Five connected steps showing how ESTINAD Retail helps you manage purchasing, receiving, inventory, sales, and business performance.",
    stagesNavLabel: "Steps of the retail workflow",
    stages: [
      {
        id: "purchase",
        navLabel: "Order",
        title: "Order from your suppliers",
        body: "Write the purchase order before the goods arrive, so receiving starts from a clear record.",
      },
      {
        id: "receive",
        navLabel: "Receive",
        title: "Receive what really arrived",
        body: "Tick off the delivery against the order. Only what you confirm enters your stock.",
      },
      {
        id: "stock",
        navLabel: "Manage Stock",
        title: "See what is on the shelf",
        body: "Quantities per product, with low stock flagged before it runs out.",
      },
      {
        id: "sell",
        navLabel: "Sell",
        title: "Sell at the counter",
        body: "Scan or search, take cash or record a CIB or Edahabia payment from your terminal, print the receipt. The same record updates your stock.",
      },
      {
        id: "understand",
        navLabel: "Review Performance",
        title: "Review the day",
        body: "Revenue, orders, profit and what needs your attention, on one screen.",
      },
    ],
  },
  pillars: {
    title: "Three things you can check yourself.",
    items: [
      {
        title: "Sells without the internet",
        body: "Scanning, payment, receipts and returns do not wait for the internet, the cloud or a licence check.",
        imageAlt: "The ESTINAD Retail till with products, low-stock flags and the current order",
      },
      {
        title: "Stock you can explain",
        body: "Every change to a stock number is a recorded movement: a sale, a return, a delivery, a count.",
        imageAlt: "The ESTINAD Retail stock levels screen grouped by category",
      },
      {
        title: "Cash counted at close",
        body: "Each person works with a PIN and a role. A manager approves what needs approval.",
        imageAlt: "",
      },
    ],
    cashIntro: "",
    cashSteps: [
      "Open the shift with a float",
      "Count the drawer at close",
      "Print the X and Z reports",
    ],
    cashDetails: [
      "The cashier signs in with a PIN and enters the cash in the drawer. Every sale until close belongs to this shift.",
      "Expected cash is the float plus cash sales, minus cash refunds, plus pay-ins, minus pay-outs. The difference shows as soon as the count is entered.",
      "The X report prints the shift so far without closing it. The Z report closes it with the counted cash and the difference.",
    ],
    ledger: {
      title: "Example shift close",
      badge: "Z report",
      currency: "DA",
      float: "Float",
      sales: "Cash sales",
      refunds: "Cash refunds",
      payIns: "Pay-ins",
      payOuts: "Pay-outs",
      expected: "Expected",
      counted: "Counted",
      difference: "Difference",
    },
  },
  start: {
    title: "Five steps to your first sale.",
    intro: "Everything happens on one Windows PC. We stay on the line for the first hour if you want.",
    labels: ["Request", "Install", "Add products", "Connect", "Sell"],
    steps: [
      "Request the trial. We send the download link on WhatsApp the same working day.",
      "Install ESTINAD Retail on a Windows 10 or 11 PC and start the 14-day trial.",
      "Add your products, or load them with us during setup.",
      "Connect your barcode scanner and receipt printer.",
      "Sell, then close your first shift.",
    ],
  },
  pricing: {
    title: "One subscription per shop.",
    body: "Your server runs your shop. We keep it up to date and answer when you call.",
    annual: "Yearly",
    monthly: "Monthly",
    billingLabel: "Billing period",
    annualPrice: "39,000 DA",
    annualCadence: "per year, excl. tax",
    annualNote: "34% less than paying monthly",
    monthlyPrice: "4,900 DA",
    monthlyCadence: "per month, excl. tax",
    monthlyNote: "Stop at the end of any paid month",
    includedTitle: "Included",
    included: [
      "Your shop server and one counter",
      "Software updates",
      "WhatsApp and phone support, Sunday to Thursday, 9:00–17:00",
      "Scheduled local backups",
      "Remote setup",
    ],
    extras: [
      { label: "Extra counter", annual: "+12,000 DA per year", monthly: "+1,500 DA per month" },
      { label: "On-site setup", annual: "15,000 DA, Algiers area", monthly: "15,000 DA, Algiers area" },
    ],
    payment: "Pay by bank transfer, or by cash or cheque at activation. Your licence is issued the same working day.",
    details: "Full pricing details",
  },
  faq: {
    title: "Questions owners ask first.",
    items: [
      {
        q: "Does it work without internet?",
        a: "Yes. Selling, stock and reports run on the server in your shop. Internet is needed only to activate the licence and to download updates.",
      },
      {
        q: "Does it take CIB and Edahabia cards?",
        a: "It records the payments you take on your own payment terminal: cash, CIB, Edahabia, cheque, QR or split. It does not process cards itself.",
      },
      {
        q: "What equipment do I need?",
        a: "A Windows 10 or 11 PC, a USB 80 mm receipt printer, a USB barcode scanner and a cash drawer driven by the printer. Use what you have, or ask us for a kit by quote.",
      },
      {
        q: "Can I run several shops?",
        a: "Today: one shop with several counters. Managing several shops from one account is planned, not available.",
      },
      {
        q: "Why a subscription and not a one-off licence?",
        a: "Because the work on your software continues after installation: updates and support. If you stop, the software warns you first, then limits some features. Open sales always finish, and your data stays on your server.",
      },
      {
        q: "Do you train my staff?",
        a: "Yes. Every trial gets a first-hour session by video call, in French or Arabic. On-site training comes with on-site setup in the Algiers area.",
      },
      {
        q: "Are my data backed up?",
        a: "The server makes scheduled local backups and checks a backup before restoring it. Keep a copy on another disk too.",
      },
    ],
  },
  final: {
    title: "Try it on your own counter.",
    body: "Fourteen days, the full product, on your own PC.",
    primaryCta: "Start the 14-day trial",
    secondaryCta: "Talk to the team",
    equipmentTitle: "No equipment yet?",
    equipmentBody: "Tell us what you have. We check it with ESTINAD Retail, or propose a kit and a setup date.",
    equipmentCta: "Check my equipment",
    kitCta: "Request a kit",
  },
};

export type RetailLandingCopy = typeof retailLandingEn;
