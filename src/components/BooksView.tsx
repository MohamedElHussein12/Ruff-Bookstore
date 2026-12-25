"use client";

import { BookMarked } from "lucide-react";
import { books } from "@/data/books";
import { BookCard } from "./BookCard";
import { useApp } from "./AppProviders";

export function BooksView() {
  const { t } = useApp();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-[#E5E7EB] pb-7 sm:flex-row sm:items-end dark:border-[#334155]">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#B45309]/10 px-3 py-1 text-xs font-semibold text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.books.eyebrow}</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl dark:text-[#F1F5F9]">
            {t.books.title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-[#CBD5E1]">
            {t.books.subtitle}
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-bold text-[#1F2937] shadow-xs dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]">
          {t.books.countLabel}
        </div>
      </div>

      {/* Exactly 4 books: 4 columns on desktop, 2 on tablet, 1 on mobile */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
