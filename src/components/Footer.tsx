"use client";

import Link from "next/link";
import { useApp } from "./AppProviders";

export function Footer() {
  const { t } = useApp();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/books", label: t.nav.books },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <footer className="mt-auto border-t border-[#E5E7EB] bg-white/70 dark:border-[#334155] dark:bg-[#1E293B]/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-7 text-sm sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-bold text-[#1F2937] dark:text-[#F1F5F9]">
            {t.brand.name}
          </span>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            {t.footer.copyright} &middot; {t.footer.note}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4B5563] hover:text-[#B45309] dark:text-[#CBD5E1] dark:hover:text-[#F59E0B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
