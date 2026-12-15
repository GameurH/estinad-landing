"use client";

import { useEffect, useRef } from "react";

/** The three shapes of the ESTINAD mark, from the brand file. */
const SHAPES = [
  "M12 11H18V29H43V35H18V53H12Z",
  "M21 4H52V21H30V15H46V10H27V26H21Z",
  "M21 38H27V54H46V49H30V43H52V60H21Z",
];

const VIEW = { x: 10, y: 2, w: 44, h: 60 };
const CENTER = { x: 32, y: 32 };

/** How long the outline takes to draw itself before the mouse can light it. */
const INTRO_MS = 2100;

/** The ESTINAD mark drawn as a glowing outline; the mouse acts as a light that brightens the edges near it. */
export function HeroMark({
  label,
  className = "relative mx-auto aspect-[44/60] w-[min(62vw,380px)] lg:w-full lg:max-w-[400px] xl:max-w-[430px]",
}: {
  label: string;
  className?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<SVGRadialGradientElement>(null);
  const shineRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cur = { ...CENTER, glow: 0 };
    const goal = { ...CENTER, glow: 0 };
    let frame = 0;
    let ready = false;

    const paint = () => {
      const outside = Math.max(0, Math.hypot(cur.x - CENTER.x, cur.y - CENTER.y) - 22);
      spotRef.current?.setAttribute("cx", cur.x.toFixed(2));
      spotRef.current?.setAttribute("cy", cur.y.toFixed(2));
      spotRef.current?.setAttribute("r", (18 + outside * 0.9).toFixed(2));
      if (shineRef.current) shineRef.current.style.opacity = cur.glow.toFixed(3);
    };

    const tick = () => {
      cur.x += (goal.x - cur.x) * 0.12;
      cur.y += (goal.y - cur.y) * 0.12;
      cur.glow += (goal.glow - cur.glow) * 0.12;
      paint();
      const settled = Math.abs(goal.x - cur.x) < 0.05 && Math.abs(goal.y - cur.y) < 0.05 && Math.abs(goal.glow - cur.glow) < 0.005;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const aim = (x: number, y: number, glow: number) => {
      Object.assign(goal, { x, y, glow });
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = box.getBoundingClientRect();
      const x = VIEW.x + ((e.clientX - r.left) / r.width) * VIEW.w;
      const y = VIEW.y + ((e.clientY - r.top) / r.height) * VIEW.h;
      const away = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      aim(x, y, ready ? Math.min(1, Math.max(0, 1.3 - away / (r.width * 2))) : 0);
    };
    const onLeave = () => aim(goal.x, goal.y, 0);

    const timer = window.setTimeout(() => {
      ready = true;
    }, INTRO_MS);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={boxRef} role="img" aria-label={label} className={className}>
      <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} className="size-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="hero-mark-line" gradientUnits="userSpaceOnUse" x1="14" y1="4" x2="50" y2="62">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.68" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.24" />
          </linearGradient>
          <radialGradient ref={spotRef} id="hero-mark-spot" gradientUnits="userSpaceOnUse" cx={CENTER.x} cy={CENTER.y} r="18">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <filter id="hero-mark-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
          <filter id="hero-mark-bloom" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        <g className="hero-glow" fill="none" stroke="url(#hero-mark-line)" strokeWidth="0.32" filter="url(#hero-mark-glow)">
          {SHAPES.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g fill="none" stroke="url(#hero-mark-line)" strokeWidth="0.14">
          {SHAPES.map((d, i) => (
            <path key={d} d={d} pathLength={1} className="hero-draw" style={{ animationDelay: `${0.1 + i * 0.12}s` }} />
          ))}
        </g>
        <g ref={shineRef} fill="none" stroke="url(#hero-mark-spot)" style={{ opacity: 0 }}>
          <g strokeWidth="1.1" filter="url(#hero-mark-bloom)">
            {SHAPES.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g strokeWidth="0.45" filter="url(#hero-mark-glow)">
            {SHAPES.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g strokeWidth="0.2">
            {SHAPES.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
