import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "عن المكتبة | About — مكتبة رُفّ",
  description:
    "تعرف على قصة مكتبة رُفّ وقيمنا في اختيار الكتب ودعم القراءة.",
};

export default function AboutPage() {
  return <AboutView />;
}
