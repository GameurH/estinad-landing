"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/** Loads the small motion feature set once and follows the visitor's reduced-motion setting. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
