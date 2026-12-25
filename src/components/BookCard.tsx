"use client";

import { getBookField, type BookItem } from "@/data/books";
import { useApp } from "./AppProviders";

function CoverOrnament({
  variant,
}: {
  variant: BookItem["coverStyle"]["ornament"];
}) {
  switch (variant) {
    case "arch":
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24 text-white/15"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24 102V58C24 34 40 18 60 18C80 18 96 34 96 58V102"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M38 102V62C38 45 48 34 60 34C72 34 82 45 82 62V102"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="62" r="8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "grid":
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24 text-white/15"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="2" />
          <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="10" fill="currentColor" />
          <line x1="60" y1="12" x2="60" y2="108" stroke="currentColor" strokeWidth="1.2" />
          <line x1="12" y1="60" x2="108" y2="60" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "compass":
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24 text-white/15"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="60,16 74,46 104,60 74,74 60,104 46,74 16,60 46,46"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="60" cy="60" r="12" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="3" fill="currentColor" />
        </svg>
      );
    case "spark":
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24 text-white/15"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="30"
            y="30"
            width="60"
            height="60"
            rx="12"
            transform="rotate(45 60 60)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="42"
            y="42"
            width="36"
            height="36"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="60" r="6" fill="currentColor" />
        </svg>
      );
  }
}

export function BookCard({ book }: { book: BookItem }) {
  const { language, t } = useApp();

  const title = getBookField(book.title, language);
  const author = getBookField(book.author, language);
  const category = getBookField(book.category, language);
  const price = getBookField(book.price, language);

  return (
    <article className="book-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs hover:-translate-y-1 hover:border-[#B45309]/40 hover:shadow-lg dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#F59E0B]/40">
      {/* Styled cover visual placeholder */}
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br ${book.coverStyle.gradient} p-5 text-white`}
      >
        {/* Book spine shading */}
        <div
          className={`pointer-events-none absolute inset-y-0 start-0 w-3.5 ${book.coverStyle.spine} shadow-inner`}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 start-3.5 w-px bg-white/15"
          aria-hidden="true"
        />

        {/* Delicate decorative inner frame */}
        <div
          className={`relative flex h-full flex-col justify-between rounded-lg border ${book.coverStyle.accentLine} p-4 ps-5`}
        >
          <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-white/75">
            <span>{t.books.coverLabel}</span>
            <span className="font-mono">{book.editionNumber}</span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center py-2 text-center">
            <div className="mb-2 opacity-90 transition-transform duration-300 group-hover:scale-105">
              <CoverOrnament variant={book.coverStyle.ornament} />
            </div>
            <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-tight text-white drop-shadow-xs sm:text-[17px]">
              {title}
            </h3>
          </div>

          <div className="flex flex-col items-center gap-1 border-t border-white/15 pt-2.5 text-center">
            <span className="text-[11px] font-medium text-white/80">
              {author}
            </span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3">
          <span className="inline-flex items-center rounded-full bg-[#B45309]/10 px-2.5 py-1 text-xs font-semibold text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]">
            {category}
          </span>
        </div>

        <h2 className="text-base font-bold leading-snug text-[#1F2937] sm:text-lg dark:text-[#F1F5F9]">
          {title}
        </h2>

        <p className="mb-4 mt-1.5 text-sm text-[#4B5563] dark:text-[#94A3B8]">
          {t.books.authorPrefix} {author}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#E5E7EB] pt-4 dark:border-[#334155]">
          <span className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
            {t.books.priceLabel}
          </span>
          <span className="inline-flex items-center rounded-lg bg-[#FAF8F5] px-3 py-1 text-sm font-extrabold text-[#B45309] ring-1 ring-[#B45309]/20 dark:bg-[#0F172A] dark:text-[#F59E0B] dark:ring-[#F59E0B]/30">
            {price}
          </span>
        </div>
      </div>
    </article>
  );
}
