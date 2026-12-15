import { HardwareNav } from "@/components/hardware/HardwareNav";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { defaultLocale, isLocale, lp, type Locale } from "@/lib/i18n-config";

export default async function HardwareLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  const hw = siteV3[l].hardware;
  return (
    <>
      <HardwareNav
        label={siteV3[l].nav.hardware}
        links={hw.navLinks.map((x) => ({ label: x.label, href: lp(l, x.href) }))}
      />
      {children}
    </>
  );
}
