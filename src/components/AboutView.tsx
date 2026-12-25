"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookHeart, Feather, Sparkles } from "lucide-react";
import { useApp } from "./AppProviders";

export function AboutView() {
  const { t, dir } = useApp();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const valueIcons = [Sparkles, BookHeart, Feather];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page header */}
      <header className="mx-auto max-w-3xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#B45309]/10 px-3.5 py-1 text-xs font-semibold text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]">
          {t.about.eyebrow}
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl lg:text-5xl dark:text-[#F1F5F9]">
          {t.about.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg dark:text-[#CBD5E1]">
          {t.about.subtitle}
        </p>
      </header>

      {/* Our Story */}
      <section className="mx-auto mt-12 max-w-4xl rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-xs sm:p-10 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-[#B45309] dark:bg-[#F59E0B]" />
          <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl dark:text-[#F1F5F9]">
            {t.about.storyTitle}
          </h2>
        </div>

        <div className="space-y-4 text-sm leading-8 text-[#4B5563] sm:text-base dark:text-[#CBD5E1]">
          {t.about.storyParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 3 Value cards */}
      <section className="mt-14">
        <h2 className="mb-7 text-center text-2xl font-bold text-[#1F2937] dark:text-[#F1F5F9]">
          {t.about.valuesTitle}
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.about.values.map((value, index) => {
            const Icon = valueIcons[index] ?? Sparkles;
            return (
              <div
                key={value.title}
                className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs dark:border-[#334155] dark:bg-[#1E293B]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#B45309]/10 text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#1F2937] sm:text-lg dark:text-[#F1F5F9]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-14 rounded-2xl border border-[#B45309]/20 bg-gradient-to-br from-[#B45309]/8 via-white to-[#FAF8F5] p-8 text-center shadow-xs sm:p-10 dark:border-[#F59E0B]/25 dark:from-[#F59E0B]/12 dark:via-[#1E293B] dark:to-[#0F172A]">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl dark:text-[#F1F5F9]">
          {t.about.ctaHeading}
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#4B5563] sm:text-base dark:text-[#CBD5E1]">
          {t.about.ctaDescription}
        </p>
        <div className="mt-6">
          <Link
            href="/books"
            className="btn-interactive inline-flex items-center justify-center gap-2 rounded-xl bg-[#B45309] px-7 py-3 text-sm font-bold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#92400E] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 dark:bg-[#F59E0B] dark:text-[#0F172A] dark:hover:bg-[#FBBF24] dark:focus-visible:ring-[#F59E0B] dark:focus-visible:ring-offset-[#0F172A]"
          >
            <span>{t.about.ctaButton}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
