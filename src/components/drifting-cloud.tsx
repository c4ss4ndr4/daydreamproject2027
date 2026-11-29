"use client";

import Image from "next/image";
import { motion } from "motion/react";
import cloud from "../../public/art/cloud-cutout.png";

/**
 * The original Daydream cloud, cut out from design/art/cloud.png so the sky behind it is the CSS gradient
 * and the image stays small (it's the Largest Contentful Paint element on the home page).
 *
 * It drifts into place once on load (three seconds, then stops, so no pause control is needed).
 * Only `transform` moves; opacity stays at 1 so it counts for LCP straight away. With reduced
 * motion it simply appears in place.
 */
export function DriftingCloud({ priority = false }: { priority?: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-[clamp(5rem,30vw,32rem)] w-[18rem] sm:w-[27.5rem]"
      initial={{ x: -48 }}
      animate={{ x: 0 }}
      transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
    >
      <Image
        src={cloud}
        alt=""
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        sizes="(min-width: 40rem) 440px, 288px"
        className="h-auto w-full"
      />
    </motion.div>
  );
}
