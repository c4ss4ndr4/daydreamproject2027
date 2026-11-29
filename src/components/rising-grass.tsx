"use client";

import { motion } from "motion/react";

/**
 * The original grass and birds strip. It rises a little as the footer scrolls into view, once.
 * It’s decorative: aria-hidden, and with reduced motion it’s simply there.
 */
export function RisingGrass() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[url(/art/grass.webp)] bg-[length:auto_100%] bg-bottom bg-repeat-x"
      initial={{ y: 32 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
