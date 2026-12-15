"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** Phone-only bar that keeps the trial button in thumb reach once the hero button scrolls away. */
export function StickyCta({ label, href, secondary }: { label: string; href: string; secondary?: { label: string; href: string } }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const target = document.querySelector("[data-hero-cta]");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(target);
    return () => io.disconnect();
  }, []);
  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={`glass fixed inset-x-0 bottom-0 z-30 border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] lg:hidden ${show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
    >
      <div className="flex gap-2">
        {secondary ? (
          <Link href={secondary.href} className="btn btn-secondary min-w-0 flex-1 rounded-full">{secondary.label}</Link>
        ) : null}
        <Link href={href} className="btn btn-primary min-w-0 flex-[1.4] rounded-full">{label}</Link>
      </div>
    </div>
  );
}
