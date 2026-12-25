import type { Language } from "./translations";

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface BookItem {
  id: string;
  title: LocalizedText;
  author: LocalizedText;
  category: LocalizedText;
  price: LocalizedText;
  coverStyle: {
    gradient: string;
    spine: string;
    accentLine: string;
    ornament: "arch" | "grid" | "compass" | "spark";
  };
  editionNumber: string;
}

export const books: BookItem[] = [
  {
    id: "granada-trilogy",
    title: {
      ar: "ثلاثية غرناطة",
      en: "Granada Trilogy",
    },
    author: {
      ar: "رضوى عاشور",
      en: "Radwa Ashour",
    },
    category: {
      ar: "رواية تاريخية",
      en: "Historical Novel",
    },
    price: {
      ar: "280 ج.م",
      en: "280 EGP",
    },
    coverStyle: {
      gradient: "from-[#7C2D12] via-[#9A3412] to-[#431407]",
      spine: "bg-[#431407]/50",
      accentLine: "border-[#FCD34D]/50",
      ornament: "arch",
    },
    editionNumber: "01",
  },
  {
    id: "atomic-habits",
    title: {
      ar: "العادات الذرية",
      en: "Atomic Habits",
    },
    author: {
      ar: "جيمس كلير",
      en: "James Clear",
    },
    category: {
      ar: "تطوير الذات",
      en: "Self-Development",
    },
    price: {
      ar: "320 ج.م",
      en: "320 EGP",
    },
    coverStyle: {
      gradient: "from-[#134E4A] via-[#0F766E] to-[#042F2E]",
      spine: "bg-[#042F2E]/50",
      accentLine: "border-[#99F6E4]/45",
      ornament: "grid",
    },
    editionNumber: "02",
  },
  {
    id: "land-of-zikola",
    title: {
      ar: "أرض زيكولا",
      en: "Land of Zikola",
    },
    author: {
      ar: "عمرو عبد الحميد",
      en: "Amr Abdel Hamid",
    },
    category: {
      ar: "فانتازيا",
      en: "Fantasy",
    },
    price: {
      ar: "195 ج.م",
      en: "195 EGP",
    },
    coverStyle: {
      gradient: "from-[#312E81] via-[#3730A3] to-[#1E1B4B]",
      spine: "bg-[#1E1B4B]/55",
      accentLine: "border-[#C7D2FE]/45",
      ornament: "compass",
    },
    editionNumber: "03",
  },
  {
    id: "subtle-art",
    title: {
      ar: "فن اللامبالاة",
      en: "The Subtle Art of Not Giving a F*ck",
    },
    author: {
      ar: "مارك مانسون",
      en: "Mark Manson",
    },
    category: {
      ar: "تنمية بشرية",
      en: "Personal Growth",
    },
    price: {
      ar: "260 ج.م",
      en: "260 EGP",
    },
    coverStyle: {
      gradient: "from-[#B45309] via-[#92400E] to-[#451A03]",
      spine: "bg-[#451A03]/50",
      accentLine: "border-[#FDE68A]/55",
      ornament: "spark",
    },
    editionNumber: "04",
  },
];

export function getBookField(field: LocalizedText, lang: Language): string {
  return field[lang];
}
