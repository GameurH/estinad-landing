"use client";

import { m } from "framer-motion";

/** Slides its content down once, like a ticket leaving a thermal printer. */
export function TicketPrint({ children }: { children: React.ReactNode }) {
  return (
    <m.div
      initial={{ y: "-40%" }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
    >
      {children}
    </m.div>
  );
}
