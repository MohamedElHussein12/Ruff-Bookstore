# مكتبة رُفّ | Ruff Bookstore

A clean, modern bilingual (Arabic / English) bookstore web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Dark / Light Mode Toggle** in the Navbar with `localStorage` persistence (`ruff-theme`), pre-hydration inline script to prevent theme flash, and Tailwind v4 class-based `@custom-variant dark`.
- **Arabic / English Language Toggle** (`EN` / `عربي`) defaulting to Arabic (`lang="ar"`, `dir="rtl"`), switching `lang` and `dir` dynamically with `localStorage` persistence (`ruff-lang`).
- **Fonts** loaded via `next/font/google`: **Cairo** (Arabic) and **Inter** (English).
- **Routes**:
  - `/` — Hero section with welcoming tagline, primary CTAs, and 3-item feature strip.
  - `/books` — Balanced 4-book responsive grid (`4 / 2 / 1` columns) with styled literary book cover placeholders, category badge, title, author, and highlighted price.
  - `/about` — Bookstore story, 3 value cards, and CTA back to `/books`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Lint

```bash
npm run lint
npm run build
npm start
```
