import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/chrome/Header";
import { Footer } from "@/components/chrome/Footer";
import type { HeaderData } from "@/components/chrome/types";
import type { AppIconSlug } from "@/components/brand/AppIcon";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { getDict } from "@/lib/i18n";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { defaultLocale, locales, localeMeta, isLocale, productStatus, type Locale } from "@/lib/i18n-config";
import { listedProductSlugs } from "@/lib/products";
import { hreflangMeta } from "@/lib/seo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap" });
const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f9fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const THEME_INIT_SCRIPT = `(function(){try{var p=location.pathname||"";var fl=/^\\/(?:(?:en|fr|ar)\\/)?products\\/[^/]+/.test(p);var k="estinad_theme",v=localStorage.getItem(k)||"system";if(v!=="light"&&v!=="dark"&&v!=="system")v="system";var d=!fl&&(v==="dark"||(v==="system"&&matchMedia("(prefers-color-scheme: dark)").matches));var r=document.documentElement;r.dataset.themePref=v;r.dataset.theme=d?"dark":"light";}catch(e){}})();`;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  const d = getDict(l);
  const m = siteV3[l].meta;
  return {
    metadataBase: new URL("https://estinad.com"),
    title: { default: m.title, template: d.meta.titleTemplate },
    description: m.description,
    appleWebApp: { title: "ESTINAD" },
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      type: "website",
      siteName: "ESTINAD",
      locale: l,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "ESTINAD" }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.ogDescription,
      images: ["/og.png"],
    },
    alternates: hreflangMeta(l, ""),
  };
}

export default async function LocaleLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const d = getDict(l);
  const s = siteV3[l];
  const meta = localeMeta[l];

  const headerData: HeaderData = {
    locale: l,
    skip: d.ui.skip,
    menuOpen: d.ui.menuOpen,
    menuClose: d.ui.menuClose,
    mainNav: d.ui.mainNav,
    localeLabel: d.ui.locale.label,
    localeShort: d.ui.locale.short,
    theme: d.ui.theme,
    nav: [
      { label: s.nav.products, href: "/products", kind: "products" },
      { label: s.nav.architecture, href: "/architecture", kind: "architecture", desc: s.nav.drawerDesc.architecture },
      { label: s.nav.hardware, href: "/hardware", kind: "hardware", desc: s.nav.drawerDesc.hardware },
      { label: s.nav.partners, href: "/partners", kind: "partners", desc: s.nav.drawerDesc.partners },
      { label: s.nav.enterprise, href: "/enterprise", kind: "enterprise", desc: s.nav.drawerDesc.enterprise },
    ],
    products: listedProductSlugs().map((slug) => ({
      slug: slug as AppIconSlug,
      name: d.products.items[slug].name,
      oneLiner: d.products.items[slug].oneLiner,
      status: productStatus[slug],
      statusLabel: d.products.index.statuses[productStatus[slug]],
      href: `/products/${slug}`,
    })),
    productsLabel: d.ui.drawer.products,
    productsAll: { label: s.nav.productsAll, href: "/products" },
    productsIntro: s.nav.productsIntro,
    exploreLabel: d.ui.drawer.explore,
    cta: { quote: s.nav.bookDemo, trial: s.nav.startTrial, demo: s.nav.bookDemo },
    trustLine: s.nav.trustLine,
  };

  return (
    <html
      lang={meta.htmlLang}
      dir={meta.dir}
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${ibmPlexArabic.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <MotionProvider>
          <Header data={headerData} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer locale={l} d={d} />
        </MotionProvider>
      </body>
    </html>
  );
}
