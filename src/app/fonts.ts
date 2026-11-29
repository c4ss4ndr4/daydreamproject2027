import localFont from "next/font/local";

/**
 * Self-hosted fonts (OFL), so the site makes no requests to Google and the fallback is
 * size-adjusted by next/font to avoid layout shift while the fonts load.
 */
export const youngSerif = localFont({
  src: "../fonts/young-serif-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-young-serif",
  fallback: ["Georgia", "serif"],
});

export const atkinson = localFont({
  src: [
    { path: "../fonts/atkinson-hyperlegible-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/atkinson-hyperlegible-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/atkinson-hyperlegible-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/atkinson-hyperlegible-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  display: "swap",
  variable: "--font-atkinson",
  fallback: ["system-ui", "sans-serif"],
});
