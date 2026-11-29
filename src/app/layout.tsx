import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { MotionProvider } from "@/components/motion-provider";
import { GrassFooter } from "@/components/grass-footer";
import { PreviewBanner } from "@/components/preview-banner";
import { siteUrl } from "@/lib/site";
import { atkinson, youngSerif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Daydream Project — the studio of Cassandra Marshall",
    template: "%s · Daydream Project",
  },
  description:
    "Daydream Project is the studio of Cassandra Marshall: accessible, fast websites since 2000, and AI tools now.",
  openGraph: { type: "website", siteName: "Daydream Project" },
};

export const viewport: Viewport = {
  themeColor: "#47B8FA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${atkinson.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-surface focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>
        <MotionProvider>
          <div className="flex-1">{children}</div>
          <GrassFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
