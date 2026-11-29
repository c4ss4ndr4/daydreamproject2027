"use client";

import { MotionConfig } from "motion/react";

/**
 * Motion respects the visitor’s "reduce motion" setting everywhere: transform animations are
 * skipped and elements land straight in their final state.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
