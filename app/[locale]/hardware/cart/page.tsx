import { redirect } from "next/navigation";
import { isLocale, lp, type Locale } from "@/lib/i18n-config";

type Props = { params: Promise<{ locale: string }> };

export default async function HardwareCartPage({ params }: Props) {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : "en";
  redirect(lp(l, "/hardware/quote"));
}
