export type Language = "ar" | "en";

export interface TranslationContent {
  brand: {
    name: string;
    shortTag: string;
  };
  nav: {
    home: string;
    books: string;
    about: string;
    switchLangLabel: string;
    switchLangAria: string;
    toggleThemeAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  home: {
    eyebrow: string;
    title: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    statsLabel: string;
    features: {
      title: string;
      description: string;
    }[];
  };
  books: {
    eyebrow: string;
    title: string;
    subtitle: string;
    countLabel: string;
    coverLabel: string;
    authorPrefix: string;
    priceLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyParagraphs: string[];
    valuesTitle: string;
    values: {
      title: string;
      description: string;
    }[];
    ctaHeading: string;
    ctaDescription: string;
    ctaButton: string;
  };
  footer: {
    copyright: string;
    note: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  ar: {
    brand: {
      name: "مكتبة رُفّ",
      shortTag: "مكتبة مستقلة منتقاة",
    },
    nav: {
      home: "الرئيسية",
      books: "الكتب",
      about: "عن المكتبة",
      switchLangLabel: "EN",
      switchLangAria: "Switch language to English",
      toggleThemeAria: "تبديل المظهر الفاتح والداكن",
      openMenuAria: "فتح القائمة",
      closeMenuAria: "إغلاق القائمة",
    },
    home: {
      eyebrow: "مرحباً بك في عالم القراءة الهادئ",
      title: "مكتبة رُفّ",
      tagline:
        "مساحتك الهادئة لاكتشاف الكتب العربية والعالمية المختارة بعناية",
      primaryCta: "تصفح الكتب",
      secondaryCta: "عن المكتبة",
      statsLabel: "إصدارات مختارة للقراء",
      features: [
        {
          title: "اختيار دقيق",
          description:
            "ننتقي كل عنوان بعناية ليمنحك قيمة حقيقية وتجربة قراءة تستحق وقتك.",
        },
        {
          title: "قراءة ممتعة",
          description:
            "طبعات عربية وعالمية مريحة تجمع بين جودة المحتوى وجمال التصميم.",
        },
        {
          title: "توصيل سريع",
          description:
            "تغليف أنيق وشحن موثوق يصل بالكتب إلى باب بيتك بكل عناية.",
        },
      ],
    },
    books: {
      eyebrow: "المجموعة المختارة",
      title: "قائمة الكتب",
      subtitle:
        "أربعة أعمال مميزة تجمع بين الأدب العربي التاريخي، تطوير الذات، الفانتازيا، والنمو الشخصي.",
      countLabel: "4 كتب مختارة",
      coverLabel: "مكتبة رُفّ",
      authorPrefix: "بقلم",
      priceLabel: "السعر",
    },
    about: {
      eyebrow: "تعرّف علينا",
      title: "عن مكتبة رُفّ",
      subtitle:
        "مساحة ثقافية رقمية هادئة تهدف إلى ربط القارئ بالكتاب الجيد دون ضجيج أو تشتيت.",
      storyTitle: "قصتنا",
      storyParagraphs: [
        "بدأت مكتبة رُفّ من فكرة بسيطة: أن يكون البحث عن كتابك القادم تجربة هادئة ومُلهمة تشبه الوقوف أمام رفٍّ أنيق في مكتبة دافئة، لا وسط ازدحام القوائم الطويلة.",
        "نحرص على اختيار مزيج متوازن من الروايات العربية المؤثرة والكتب العالمية الأكثر إلهاماً، بحيث يجد كل قارئ ما يلمس اهتماماته ويضيف إلى معرفته وخياله.",
        "سواء كنت تبحث عن رحلة تاريخية مشوقة، أو عادات عملية تغيّر يومك، أو عالم خيالي تأسره التفاصيل، فإن رُفّ هي نقطة انطلاقك الدائمة.",
      ],
      valuesTitle: "ما نؤمن به",
      values: [
        {
          title: "الاختيار بعناية",
          description:
            "نفضّل الجودة على الكثرة، ونركز على العناوين التي تترك أثراً حقيقياً لدى القارئ.",
        },
        {
          title: "دعم القراءة",
          description:
            "نسعى لتعزيز عادة القراءة اليومية وجعل الكتب العربية والعالمية أقرب وأسهل وصولاً.",
        },
        {
          title: "تجربة مريحة",
          description:
            "واجهة هادئة ثنائية اللغة مع دعم الوضع الليلي لتصفح مريح في أي وقت.",
        },
      ],
      ctaHeading: "هل أنت مستعد لاكتشاف كتابك القادم؟",
      ctaDescription:
        "استعرض مجموعتنا المختارة من الكتب العربية والعالمية وابدأ رحلتك الآن.",
      ctaButton: "تصفح الكتب",
    },
    footer: {
      copyright: "© 2026 مكتبة رُفّ",
      note: "جميع الحقوق محفوظة.",
    },
  },
  en: {
    brand: {
      name: "Ruff Bookstore",
      shortTag: "Independent Curated Books",
    },
    nav: {
      home: "Home",
      books: "Books",
      about: "About",
      switchLangLabel: "عربي",
      switchLangAria: "التبديل إلى اللغة العربية",
      toggleThemeAria: "Toggle light and dark theme",
      openMenuAria: "Open menu",
      closeMenuAria: "Close menu",
    },
    home: {
      eyebrow: "Welcome to a calmer reading space",
      title: "Ruff Bookstore",
      tagline:
        "Your calm space to discover thoughtfully curated Arabic and international books",
      primaryCta: "Browse Books",
      secondaryCta: "About Us",
      statsLabel: "Curated titles for readers",
      features: [
        {
          title: "Curated Selection",
          description:
            "Every title is handpicked to offer lasting value and a reading experience worth your time.",
        },
        {
          title: "Enjoyable Reading",
          description:
            "Arabic and international editions that pair compelling writing with thoughtful presentation.",
        },
        {
          title: "Fast Delivery",
          description:
            "Careful packaging and dependable delivery that brings your next read straight to your door.",
        },
      ],
    },
    books: {
      eyebrow: "Curated Collection",
      title: "Books Collection",
      subtitle:
        "Four standout titles spanning historical Arabic fiction, self-development, fantasy, and personal growth.",
      countLabel: "4 Curated Books",
      coverLabel: "Ruff Edition",
      authorPrefix: "By",
      priceLabel: "Price",
    },
    about: {
      eyebrow: "Who We Are",
      title: "About Ruff Bookstore",
      subtitle:
        "A quiet digital bookshop built to connect readers with meaningful books—without clutter or distraction.",
      storyTitle: "Our Story",
      storyParagraphs: [
        "Ruff Bookstore started with a simple idea: finding your next book should feel calm and inspiring, like pausing in front of a well-kept wooden shelf in a warm neighborhood bookshop.",
        "We curate a balanced blend of resonant Arabic literature and widely loved international nonfiction, making it effortless to discover stories and ideas that genuinely stay with you.",
        "Whether you are drawn to sweeping historical fiction, practical habit-building, or imaginative worlds, Ruff is designed to be your welcoming starting point.",
      ],
      valuesTitle: "What We Stand For",
      values: [
        {
          title: "Careful Curation",
          description:
            "We favor quality over volume, spotlighting books that leave a meaningful impression.",
        },
        {
          title: "Supporting Reading",
          description:
            "We champion everyday reading habits and make Arabic and global titles easier to discover.",
        },
        {
          title: "Comfortable Experience",
          description:
            "A serene bilingual interface with seamless dark mode so browsing feels effortless anytime.",
        },
      ],
      ctaHeading: "Ready to discover your next favorite read?",
      ctaDescription:
        "Explore our handpicked collection of Arabic and international books today.",
      ctaButton: "Browse Books",
    },
    footer: {
      copyright: "© 2026 Ruff Bookstore",
      note: "All rights reserved.",
    },
  },
};
