const IMG = "/images/edu";

// موضوع‌های آموزشی (ده کادر). موضوعی که href ندارد با برچسب «به‌زودی» نمایش داده می‌شود.
export const eduTopics = [
  {
    id: "sleep",
    lines: ["خواب کودک"],
    image: `${IMG}/topic-sleep.png`,
    bg: "from-amber-50 to-orange-50",
    ring: "ring-amber-100",
    href: "/parent-education/newborn-sleep",
  },
  {
    id: "safety",
    lines: ["ایمنی", "و پیشگیری"],
    image: `${IMG}/topic-safety.png`,
    bg: "from-blue-50 to-indigo-50",
    ring: "ring-blue-100",
    href: "/parent-education/t/safety",
  },
  {
    id: "nutrition",
    lines: ["تغذیه و تغذیه سالم"],
    image: `${IMG}/topic-nutrition.png`,
    bg: "from-green-50 to-emerald-50",
    ring: "ring-green-100",
    href: "/nutrition/feeding",
  },
  {
    id: "growth",
    lines: ["رشد و تکامل", "کودک"],
    image: `${IMG}/topic-growth.png`,
    bg: "from-rose-50 to-pink-50",
    ring: "ring-rose-100",
    href: "/parent-education/t/growth",
  },
  {
    id: "vaccine",
    lines: ["واکسیناسیون", "و سلامت"],
    image: `${IMG}/topic-vaccine.png`,
    bg: "from-sky-50 to-blue-50",
    ring: "ring-sky-100",
    href: "/vaccination",
  },

  {
    id: "bond",
    lines: ["ارتباط با کودک"],
    image: `${IMG}/topic-bond.png`,
    bg: "from-sky-50 to-cyan-50",
    ring: "ring-sky-100",
    href: "",
  },
  {
    id: "illness",
    lines: ["بیماری‌های شایع", "کودکان"],
    image: `${IMG}/topic-illness.png`,
    bg: "from-orange-50 to-amber-50",
    ring: "ring-orange-100",
    href: "/parent-education/t/common-illness",
  },
  {
    id: "potty",
    lines: ["آموزش دستشویی", "رفتن"],
    image: `${IMG}/topic-potty.png`,
    bg: "from-violet-50 to-indigo-50",
    ring: "ring-violet-100",
    href: "",
  },
  {
    id: "care",
    lines: ["مراقبت‌های روزمره", "کودک"],
    image: `${IMG}/topic-bottle.png`,
    bg: "from-sky-50 to-blue-50",
    ring: "ring-sky-100",
    href: "",
  },
  {
    id: "mental",
    lines: ["سلامت روان", "و عاطفی"],
    image: `${IMG}/topic-mental.png`,
    bg: "from-pink-50 to-rose-50",
    ring: "ring-pink-100",
    href: "",
  },
];

// جدیدترین مطالب (کارت‌های عکس‌دار)
export const latest = [
  {
    id: "l-sleep",
    pill: "خواب کودک",
    title: "خواب سالم، کودک سالم",
    text: "نکات مهم برای داشتن خواب با کیفیت در کودکان",
    image: `${IMG}/article-sleep.webp`,
    href: "/parent-education/newborn-sleep",
  },
  {
    id: "l-nutrition",
    pill: "تغذیه",
    title: "تغذیه مناسب در سال اول زندگی",
    text: "راهنمای تغذیه سالم برای نوزادان و کودکان نوپا",
    image: `${IMG}/article-nutrition.webp`,
    href: "/nutrition/feeding",
  },
  {
    id: "l-growth",
    pill: "رشد و تکامل",
    title: "مراحل رشد کودک",
    text: "آشنایی با مراحل مهم رشد کودک",
    image: `${IMG}/article-growth.webp`,
    href: "/parent-education/t/growth",
  },
  {
    id: "l-vaccine",
    pill: "واکسیناسیون",
    title: "زمان‌بندی واکسیناسیون",
    text: "جدول واکسیناسیون کودکان بر اساس برنامه کشوری",
    image: `${IMG}/article-vaccine.webp`,
    href: "/vaccination",
  },
];
