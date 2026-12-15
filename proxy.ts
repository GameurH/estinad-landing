import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale, isLocale, type Locale } from "@/lib/i18n-config";

const localePattern = (locales as readonly string[]).join("|");
const LOCALE_COOKIE = "estinad_locale";

/** public/* files — must never be locale-redirected */
const PUBLIC_FILE = /\.(?:png|jpe?g|gif|webp|svg|ico|woff2?|ttf|txt|xml|json|mp4|webm)$/i;

/** Pick locale from explicit cookie first, then Accept-Language, else defaultLocale (fr). */
function detectLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale;
  }

  const header = request.headers.get("accept-language");
  if (header) {
    const candidates = header
      .split(",")
      .map((part) => {
        const [rawTag, ...params] = part.trim().split(";");
        const qParam = params.find((p) => p.trim().startsWith("q="));
        const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
        return { tag: rawTag.trim().toLowerCase(), q: Number.isNaN(q) ? 0 : q };
      })
      .sort((a, b) => b.q - a.q);

    for (const { tag } of candidates) {
      const base = tag.split("-")[0];
      if (isLocale(base)) return base;
    }
  }

  return defaultLocale;
}

/**
 * Next.js 16 proxy (formerly middleware).
 *
 * 1. Passes through root-level public files
 * 2. Rewrites locale-prefixed static assets back to the site root
 * 3. Redirects unprefixed page routes using cookie / Accept-Language / defaultLocale
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (PUBLIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  const localePrefixed = pathname.match(
    new RegExp(`^\\/(${localePattern})\\/(.+)$`),
  );
  if (localePrefixed) {
    const rest = localePrefixed[2];
    if (
      rest.startsWith("_next") ||
      rest === "favicon.ico" ||
      PUBLIC_FILE.test(`/${rest}`)
    ) {
      const url = request.nextUrl.clone();
      url.pathname = `/${rest}`;
      return NextResponse.rewrite(url);
    }
  }

  const firstSegment = pathname.split("/")[1] ?? "";
  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const target = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${target}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

/** Matcher must be exported as `config` per Next.js 16 proxy docs. */
export const config = {
  matcher: ["/((?!api|_next|favicon|sitemap.xml|robots.txt|.*\\..*).*)"],
};
