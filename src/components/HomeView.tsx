"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Sparkles, Truck } from "lucide-react";
import { useApp } from "./AppProviders";

export function HomeView() {
  const { t, dir } = useApp();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const featureIcons = [Sparkles, BookOpen, Truck];

  return (
    <div className="hero-pattern">
      {/* Hero section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B45309]/25 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#B45309] shadow-xs backdrop-blur-xs sm:text-sm dark:border-[#F59E0B]/30 dark:bg-[#1E293B]/80 dark:text-[#F59E0B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B45309] dark:bg-[#F59E0B]" />
            {t.home.eyebrow}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl dark:text-[#F1F5F9]">
            {t.home.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#4B5563] sm:text-xl dark:text-[#CBD5E1]">
            {t.home.tagline}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/books"
              className="btn-interactive inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B45309] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#92400E] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 sm:w-auto dark:bg-[#F59E0B] dark:text-[#0F172A] dark:hover:bg-[#FBBF24] dark:focus-visible:ring-[#F59E0B] dark:focus-visible:ring-offset-[#0F172A]"
            >
              <span>{t.home.primaryCta}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/about"
              className="btn-interactive inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-7 py-3.5 text-sm font-bold text-[#1F2937] shadow-xs hover:-translate-y-0.5 hover:border-[#B45309]/50 hover:text-[#B45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] sm:w-auto dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:border-[#F59E0B]/60 dark:hover:text-[#F59E0B] dark:focus-visible:ring-[#F59E0B]"
            >
              {t.home.secondaryCta}
            </Link>
          </div>

          <p className="mt-8 text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
            {t.home.statsLabel}
          </p>
        </div>
      </section>

      {/* Feature strip */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.home.features.map((feature, index) => {
            const Icon = featureIcons[index] ?? Sparkles;
            return (
              <div
                key={feature.title}
                className="flex flex-col items-start rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs dark:border-[#334155] dark:bg-[#1E293B]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#B45309]/10 text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-bold text-[#1F2937] sm:text-lg dark:text-[#F1F5F9]">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
