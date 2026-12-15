"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Equipment sub-navigation, scrollable on phones. */
export function HardwareNav({ links, label }: { links: { label: string; href: string }[]; label: string }) {
  const pathname = usePathname() ?? "";
  return (
    <nav aria-label={label} className="border-b border-line bg-canvas">
      <div className="container-x">
        <ul className="-mx-1 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {links.map((l) => {
            const current = l.href === pathname || (l.href.split("/").length > 3 && pathname.startsWith(l.href));
            return (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  aria-current={current ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm text-ink-2 transition-colors hover:bg-panel aria-[current=page]:bg-panel aria-[current=page]:font-medium aria-[current=page]:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
