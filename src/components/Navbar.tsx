"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./AppProviders";

function RuffLogoMark() {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#B45309] text-white shadow-sm dark:bg-[#F59E0B] dark:text-[#0F172A]">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M4 18.5H20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="5.5"
          y="7"
          width="3.5"
          height="9"
          rx="0.9"
          fill="currentColor"
          fillOpacity="0.95"
        />
        <rect
          x="10.25"
          y="4.5"
          width="3.5"
          height="11.5"
          rx="0.9"
          fill="currentColor"
          fillOpacity="0.72"
        />
        <path
          d="M15 6.8L18.2 5.9L19.6 15.6L16.3 16.2L15 6.8Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
      </svg>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { t, toggleLanguage, toggleTheme } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/books", label: t.nav.books },
    { href: "/about", label: t.nav.about },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-[#FAF8F5]/90 backdrop-blur-md dark:border-[#334155] dark:bg-[#0F172A]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] dark:focus-visible:ring-[#F59E0B] rounded-lg"
          onClick={() => setMenuOpen(false)}
        >
          <RuffLogoMark />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-[#1F2937] dark:text-[#F1F5F9]">
              {t.brand.name}
            </span>
            <span className="hidden text-[11px] font-medium text-[#6B7280] sm:block dark:text-[#94A3B8]">
              {t.brand.shortTag}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`btn-interactive relative rounded-lg px-3.5 py-2 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] dark:focus-visible:ring-[#F59E0B] ${
                  active
                    ? "bg-[#B45309]/10 text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]"
                    : "text-[#4B5563] hover:bg-[#1F2937]/5 hover:text-[#1F2937] dark:text-[#CBD5E1] dark:hover:bg-white/5 dark:hover:text-[#F1F5F9]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#B45309] dark:bg-[#F59E0B]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Compact action controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.nav.switchLangAria}
            className="btn-interactive inline-flex h-9 min-w-[3.25rem] cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-bold tracking-wide text-[#1F2937] shadow-xs hover:border-[#B45309]/50 hover:text-[#B45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:border-[#F59E0B]/60 dark:hover:text-[#F59E0B] dark:focus-visible:ring-[#F59E0B]"
          >
            {t.nav.switchLangLabel}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleThemeAria}
            className="btn-interactive inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#1F2937] shadow-xs hover:border-[#B45309]/50 hover:text-[#B45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:border-[#F59E0B]/60 dark:hover:text-[#F59E0B] dark:focus-visible:ring-[#F59E0B]"
          >
            <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
            <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={menuOpen}
            className="btn-interactive inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#1F2937] shadow-xs hover:border-[#B45309]/50 hover:text-[#B45309] md:hidden dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:border-[#F59E0B]/60 dark:hover:text-[#F59E0B]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5E7EB] bg-[#FAF8F5] px-4 py-3 md:hidden dark:border-[#334155] dark:bg-[#0F172A]"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-[#B45309]/10 text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]"
                      : "text-[#4B5563] hover:bg-[#1F2937]/5 hover:text-[#1F2937] dark:text-[#CBD5E1] dark:hover:bg-white/5 dark:hover:text-[#F1F5F9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
