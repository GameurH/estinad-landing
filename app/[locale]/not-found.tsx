import { NotFoundView } from "@/components/chrome/NotFoundView";
import { getDict } from "@/lib/i18n";

/** Localised not-found page; only the short message of each language reaches the browser. */
export default function NotFound() {
  return <NotFoundView copy={{ en: getDict("en").notFound, fr: getDict("fr").notFound, ar: getDict("ar").notFound }} />;
}
