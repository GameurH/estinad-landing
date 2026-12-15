import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zhfietudqhbjuqjqfvpa.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async redirects() {
    const locales = "en|fr|ar";
    return [
      // Services (legacy agency pages) → Enterprise extensions
      {
        source: `/:locale(${locales})/services`,
        destination: "/:locale/enterprise",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/services/:slug*`,
        destination: "/:locale/enterprise",
        permanent: true,
      },
      // Platform pages → single Engineering & Architecture proof page
      {
        source: `/:locale(${locales})/platform`,
        destination: "/:locale/architecture",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/platform/:slug*`,
        destination: "/:locale/architecture",
        permanent: true,
      },
      // Solutions → corresponding product pages
      {
        source: `/:locale(${locales})/solutions/retail`,
        destination: "/:locale/products/retail",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/solutions/restaurants`,
        destination: "/:locale/products/restaurant",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/solutions/multi-branch`,
        destination: "/:locale/enterprise",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/solutions`,
        destination: "/:locale/products",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/solutions/:slug*`,
        destination: "/:locale/products",
        permanent: true,
      },
      // Unverified case studies removed until H1 pilots publish named references
      {
        source: `/:locale(${locales})/case-studies`,
        destination: "/:locale/products/retail",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/case-studies/:slug*`,
        destination: "/:locale/products/retail",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/resources/case-studies`,
        destination: "/:locale/products/retail",
        permanent: true,
      },
      // Empty resource shells → Retail FAQ or Architecture
      {
        source: `/:locale(${locales})/resources/documentation`,
        destination: "/:locale/architecture",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/resources`,
        destination: "/:locale/products/retail#faq",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/resources/:slug*`,
        destination: "/:locale/products/retail#faq",
        permanent: true,
      },
      // Company subpages consolidated into /company
      {
        source: `/:locale(${locales})/company/partners`,
        destination: "/:locale/partners",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/company/:page(about|vision|careers|contact)`,
        destination: "/:locale/company",
        permanent: true,
      },
      // Partner subpages consolidated into /partners
      {
        source: `/:locale(${locales})/partners/:slug+`,
        destination: "/:locale/partners",
        permanent: true,
      },
      // Quote unified with /demo
      {
        source: `/:locale(${locales})/quote`,
        destination: "/:locale/demo",
        permanent: true,
      },
      // Hardware cart, store catalog & kit subpages → tested reference hardware
      {
        source: `/:locale(${locales})/hardware/:page(cart|checkout|confirmation)`,
        destination: "/:locale/hardware/quote",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/hardware/catalog`,
        destination: "/:locale/hardware",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/hardware/products/:id*`,
        destination: "/:locale/hardware",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/hardware/:kit(retail-counter-kit|restaurant-counter-kit|inventory-kit|multi-site-rollout)`,
        destination: "/:locale/hardware",
        permanent: true,
      },
      // Restaurant legacy bundles → main restaurant product line
      {
        source: `/:locale(${locales})/products/:slug(restaurant-ecosystem|restaurant-pos)`,
        destination: "/:locale/products/restaurant",
        permanent: true,
      },
      // Internal component slugs & withdrawn apps → architecture / products
      {
        source: `/:locale(${locales})/products/:slug(pos|waiter|kds|core|ui|native|importer)`,
        destination: "/:locale/architecture",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/products/components/:slug*`,
        destination: "/:locale/architecture",
        permanent: true,
      },
      // Frozen product lines → public products hub
      {
        source: `/:locale(${locales})/products/:slug(inventory|invoices|workforce|clinic)`,
        destination: "/:locale/products",
        permanent: true,
      },
      // ESTINAD Cloud renamed to ESTINAD Central
      {
        source: `/:locale(${locales})/products/cloud`,
        destination: "/:locale/products/central",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/products/cloud/pricing`,
        destination: "/:locale/products/central",
        permanent: true,
      },
      // Non-Retail products: no public pricing pages
      {
        source: `/:locale(${locales})/products/:slug(restaurant|distribution|menu|inventory|invoices|workforce|clinic|central)/pricing`,
        destination: "/:locale/products/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
