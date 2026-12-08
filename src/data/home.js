const IMG = "/images/home";

export const heroSlides = [
  {
    id: "main",
    pill: "مرکز تخصصی کودکان و نوزادان",
    lines: ["سلامت کودک شما،", "اولویت ماست."],
    image: `${IMG}/hero-kid.webp`,
    pos: "object-[30%_30%]",
    buttons: [
      {
        label: "نوبت درمانگاه",
        href: "/schedule",
        primary: true,
        icon: "calendar",
      },
      { label: "معرفی پزشکان", href: "/doctors", icon: "doctor" },
    ],
  },
  {
    id: "edu",
    pill: "راهنمایی مطمئن برای والدین",
    lines: ["آموزش", "به والدین"],
    image: "/images/edu/hero-mom.webp",
    pos: "object-[35%_40%]",
    buttons: [
      {
        label: "مشاهده مطالب",
        href: "/parent-education",
        primary: true,
        icon: "book",
      },
      { label: "تغذیه و دارو", href: "/nutrition", icon: "pill" },
    ],
  },
  {
    id: "growth",
    pill: "رشد و تکامل",
    lines: ["همراه رشد", "کودک شما"],
    image: "/images/growth/hero-baby.webp",
    pos: "object-[60%_30%]",
    buttons: [
      {
        label: "محاسبه‌گر رشد",
        href: "/parent-education/t/growth",
        primary: true,
        icon: "chart",
      },
      { label: "آموزش به والدین", href: "/parent-education", icon: "book" },
    ],
  },
];

// ترتیب مثل عکس (از راست به چپ)؛ در سه ستون: ردیف اول ۱ تا ۳، ردیف دوم ۴ تا ۶
export const tiles = [
  {
    id: "medicine",
    lines: ["داروخانه", "والدین"],
    href: "/nutrition",
    image: `${IMG}/tile-medicine.png`,
    bg: "from-rose-100 to-pink-50",
    ring: "ring-rose-100",
  },
  {
    id: "education",
    lines: ["آموزش", "به والدین"],
    href: "/parent-education",
    image: `${IMG}/tile-education.png`,
    bg: "from-amber-100 to-orange-50",
    ring: "ring-amber-100",
  },
  {
    id: "doctors",
    lines: ["پزشکان"],
    href: "/doctors",
    image: `${IMG}/tile-doctors.png`,
    bg: "from-violet-100 to-indigo-50",
    ring: "ring-violet-100",
  },
  {
    id: "appointment",
    lines: ["نوبت", "درمانگاه"],
    href: "/schedule",
    image: `${IMG}/tile-appointment.png`,
    bg: "from-sky-100 to-blue-50",
    ring: "ring-sky-100",
  },
  {
    id: "contact",
    lines: ["ارتباط", "با ما"],
    href: "/contact",
    image: `${IMG}/tile-contact.png`,
    bg: "from-fuchsia-100 to-purple-50",
    ring: "ring-fuchsia-100",
  },
  {
    id: "services",
    lines: ["بخش‌ها", "و خدمات"],
    href: "/services",
    image: `${IMG}/tile-services.png`,
    bg: "from-indigo-100 to-violet-50",
    ring: "ring-indigo-100",
  },
];

// موضوعات پرکاربرد (کروسل)
export const topics = [
  {
    id: "sleep",
    lines: ["خواب", "کودک"],
    href: "/parent-education/newborn-sleep",
    image: `${IMG}/topic-sleep.webp`,
    bg: "from-violet-100 to-indigo-50",
    ring: "ring-violet-100",
  },
  {
    id: "growth",
    lines: ["رشد و", "تکامل"],
    href: "/parent-education/t/growth",
    image: `${IMG}/topic-growth.webp`,
    bg: "from-emerald-100 to-teal-50",
    ring: "ring-emerald-100",
  },
  {
    id: "nutrition",
    lines: ["تغذیه", "کودک"],
    href: "/nutrition/feeding",
    image: `${IMG}/topic-nutrition.webp`,
    bg: "from-amber-100 to-yellow-50",
    ring: "ring-amber-100",
  },
];

// بنر پایین
// ⚠️ تبلیغ شیر خشک، شیشه شیر، سرشیشه و پستانک طبق قانون ممنوع است و در این لیست قرار نمی‌گیرد.
// تبلیغ مجاز (مثل پوشک) را با ad: true اضافه کنید؛ برچسب «تبلیغ» خودکار نمایش داده می‌شود.
export const promoSlides = [
  {
    id: "breastfeeding",
    title: "شیر مادر",
    sub: "بهترین آغاز زندگی",
    text: "تا ۶ ماهگی فقط شیر مادر",
    cta: "تغذیه کودک",
    href: "/nutrition/feeding",
    image: `${IMG}/promo-baby.webp`,
    kind: "photo",
  },
  {
    id: "schedule",
    title: "برنامه هفتگی درمانگاه",
    sub: "ساعت حضور پزشکان",
    text: "از شنبه تا چهارشنبه",
    cta: "مشاهده برنامه",
    href: "/schedule",
    image: `${IMG}/tile-appointment.png`,
    kind: "icon",
  },
  {
    id: "edu",
    title: "آموزش به والدین",
    sub: "اطلاعات علمی و کاربردی",
    text: "رشد، تغذیه، خواب و مراقبت",
    cta: "مطالعه مطالب",
    href: "/parent-education",
    image: `${IMG}/tile-education.png`,
    kind: "icon",
  },
  // نمونه تبلیغ مجاز (از حالت کامنت دربیاورید):
  // { id: "ad-1", ad: true, title: "نام برند پوشک", sub: "", text: "متن کوتاه", cta: "مشاهده", href: "https://example.com", image: "/images/ads/diaper.jpg", kind: "photo" },
];
