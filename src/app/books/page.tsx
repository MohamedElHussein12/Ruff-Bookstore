import type { Metadata } from "next";
import { BooksView } from "@/components/BooksView";

export const metadata: Metadata = {
  title: "قائمة الكتب | Books Collection — مكتبة رُفّ",
  description:
    "اكتشف أربعة كتب مختارة بعناية من الأدب العربي والعالمي في مكتبة رُفّ.",
};

export default function BooksPage() {
  return <BooksView />;
}
