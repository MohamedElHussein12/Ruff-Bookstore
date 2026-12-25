import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مكتبة رُفّ | Ruff Bookstore",
  description:
    "مساحتك الهادئة لاكتشاف الكتب العربية والعالمية المختارة بعناية — Your calm space to discover thoughtfully curated Arabic and international books.",
};

// Runs synchronously before first paint to prevent theme and RTL/LTR flash.
const themeAndLangInitScript = `
(function () {
  try {
    var theme = window.localStorage.getItem('ruff-theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var lang = window.localStorage.getItem('ruff-lang');
    if (lang === 'en') {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
    } else {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${cairo.variable} ${inter.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeAndLangInitScript }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1F2937] antialiased dark:bg-[#0F172A] dark:text-[#F1F5F9]">
        <AppProviders>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
