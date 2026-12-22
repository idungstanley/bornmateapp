"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Loads the small animation bundle once. People who ask for reduced motion get fades only, no movement. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Position in a group: each one starts slightly after the last. */
  index?: number;
  /** Slide in from the right instead of from below. */
  from?: "below" | "right";
  /** Lift slightly under the pointer. */
  lift?: boolean;
};

/** Eases its content in the first time it scrolls into view. */
export function Reveal({ children, className, index = 0, from = "below", lift = false }: RevealProps) {
  return (
    <m.div
      data-motion
      className={className}
      initial={{ opacity: 0, y: from === "below" ? 28 : 0, x: from === "right" ? 80 : 0 }}
      whileInView={{ opacity: 1, y: 0, x: 0, transition: { duration: 0.6, delay: index * 0.09, ease: EASE } }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={lift ? { y: -6, transition: { duration: 0.2 } } : undefined}
    >
      {children}
    </m.div>
  );
}

/** Hero content: plays on load, one line after another. */
export function Enter({ children, index = 0 }: { children: ReactNode; index?: number }) {
  return (
    <m.div data-motion initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}>
      {children}
    </m.div>
  );
}

/** One of the hero phones: rises, then settles at its angle. */
export function Phone({ children, className, rotate = 0, index = 0 }: { children: ReactNode; className: string; rotate?: number; index?: number }) {
  return (
    <m.div
      data-motion
      className={className}
      initial={{ opacity: 0, y: 90, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.15 + index * 0.12 }}
      whileHover={{ y: -12, transition: { duration: 0.25 } }}
    >
      {children}
    </m.div>
  );
}
