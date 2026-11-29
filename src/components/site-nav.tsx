"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";

/**
 * Wordmark and main navigation. The links wrap onto a second line on narrow screens, so
 * nothing hides behind a menu button. The current section is marked with aria-current and
 * an underline, not colour alone.
 */
export function SiteNav({ tone = "ink" }: { tone?: "ink" | "light" }) {
  const pathname = usePathname();
  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Main"
      className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-1 ${tone === "light" ? "text-white" : "text-ink"}`}
    >
      <Link href="/" className="nav-link font-display text-[1.5rem]">
        Daydream Project
      </Link>
      <ul className="flex flex-wrap gap-x-7 text-[1.125rem]" role="list">
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="nav-link" aria-current={current(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/studio#contact" className="nav-link font-bold">
            Start a project
          </Link>
        </li>
      </ul>
    </nav>
  );
}
