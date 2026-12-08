"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  FaMagnifyingGlass,
  FaUserDoctor,
  FaBookOpen,
  FaPills,
  FaHospital,
  FaSyringe,
  FaCompass,
  FaChevronLeft,
} from "react-icons/fa6";
import { doctors } from "@/data/doctors";
import { education } from "@/data/articles";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { vaccineInfo } from "@/data/vaccines";
import { normalize } from "@/lib/utils";

const TYPES = {
  page: { label: "صفحه", icon: FaCompass, color: "bg-sky-100 text-sky-700" },
  doctor: {
    label: "پزشک",
    icon: FaUserDoctor,
    color: "bg-violet-100 text-violet-700",
  },
  article: {
    label: "مقاله",
    icon: FaBookOpen,
    color: "bg-amber-100 text-amber-700",
  },
  product: {
    label: "دارو و مکمل",
    icon: FaPills,
    color: "bg-rose-100 text-rose-700",
  },
  service: {
    label: "خدمات",
    icon: FaHospital,
    color: "bg-emerald-100 text-emerald-700",
  },
  vaccine: {
    label: "واکسن",
    icon: FaSyringe,
    color: "bg-blue-100 text-blue-700",
  },
};

const PAGES = [
  {
    title: "برنامه درمانگاه",
    text: "نوبت ساعت حضور پزشکان",
    href: "/schedule",
  },
  { title: "معرفی پزشکان", text: "دکتر متخصص", href: "/doctors" },
  { title: "آموزش به والدین", text: "مقاله آموزش", href: "/parent-education" },
  {
    title: "رشد و تکامل",
    text: "قد وزن محاسبه رشد",
    href: "/parent-education/t/growth",
  },
  { title: "واکسیناسیون", text: "برنامه واکسن کودک", href: "/vaccination" },
  {
    title: "تغذیه کودک",
    text: "شیر مادر شیر خشک غذای کمکی",
    href: "/nutrition/feeding",
  },
  { title: "دارو و تغذیه", text: "مکمل دارو", href: "/nutrition" },
  {
    title: "دوز استامینوفن",
    text: "تب شربت قطره شیاف وزن",
    href: "/nutrition/p/acetaminophen",
  },
  { title: "بخش‌ها و خدمات", text: "امکانات بیمارستان", href: "/services" },
  { title: "ارتباط با ما", text: "تلفن شماره تماس پیامک", href: "/contact" },
];

const INDEX = [
  ...PAGES.map((p) => ({ type: "page", ...p })),
  ...doctors.map((d) => ({
    type: "doctor",
    title: d.name,
    text: d.specialty,
    href: `/doctors/${d.id}`,
  })),
  ...education.map((a) => ({
    type: "article",
    title: a.title,
    text: `${a.summary} ${a.category}`,
    href: `/parent-education/${a.slug}`,
  })),
  ...products.map((p) => ({
    type: "product",
    title: p.title,
    text: `${p.sub} ${p.tag || ""}`,
    href: `/nutrition/p/${p.slug}`,
  })),
  ...services.map((s) => ({
    type: "service",
    title: s.title,
    text: s.desc || "",
    href: s.slug ? `/services/${s.slug}` : "/services",
  })),
  ...Object.values(vaccineInfo).map((v) => ({
    type: "vaccine",
    title: v.name,
    text: v.prevents,
    href: "/vaccination",
  })),
].map((x) => ({
  ...x,
  t: normalize(x.title),
  hay: normalize(`${x.title} ${x.text}`),
}));

const QUICK = [
  "برنامه درمانگاه",
  "واکسیناسیون",
  "استامینوفن",
  "رشد و تکامل",
  "تغذیه کودک",
  "ارتباط با ما",
];

export default function SearchOverlay({ onClose }) {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  const overlayRef = useRef(null);

  // فوکوس اولیه، Escape، قفل اسکرول، و بازگشت فوکوس
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    inputRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  // فوکوسترپ ساده
  const onTrapKeyDown = (e) => {
    if (e.key !== "Tab") return;
    const nodes = overlayRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (!nodes || nodes.length === 0) return;
    const list = Array.from(nodes).filter((el) => !el.hasAttribute("disabled"));
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const results = useMemo(() => {
    const tokens = normalize(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return null;
    return INDEX.filter((x) => tokens.every((t) => x.hay.includes(t)))
      .sort((a, b) => {
        const sa = tokens.every((t) => a.t.includes(t)) ? 0 : 1;
        const sb = tokens.every((t) => b.t.includes(t)) ? 0 : 1;
        return sa - sb;
      })
      .slice(0, 30);
  }, [q]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[80] flex flex-col bg-white"
      role="dialog"
      aria-modal="true"
      aria-label="جستجو"
      onKeyDown={onTrapKeyDown}
    >
      <div className="flex items-center gap-2 border-b border-slate-200 p-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="relative flex-1">
          <FaMagnifyingGlass
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-blue-700"
            aria-hidden
          />
          <label htmlFor="site-search" className="sr-only">
            جستجو در سایت
          </label>
          <input
            id="site-search"
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو در سایت..."
            enterKeyHint="search"
            autoComplete="off"
            className="w-full rounded-2xl bg-slate-100 py-3 pl-4 pr-11 text-base outline-none ring-1 ring-slate-200 transition focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-xl px-3 py-2.5 text-sm font-bold text-blue-700 active:scale-95"
        >
          بستن
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        {!results && (
          <div>
            <p className="mb-3 text-xs font-bold text-slate-400">
              جستجوهای پرکاربرد
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setQ(t)}
                  className="rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-blue-800 ring-1 ring-sky-100 active:scale-95"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {results && results.length === 0 && (
          <p className="py-16 text-center text-sm text-slate-500">
            نتیجه‌ای پیدا نشد.
          </p>
        )}

        {results && results.length > 0 && (
          <ul className="space-y-2">
            {results.map((r, i) => {
              const T = TYPES[r.type];
              const Icon = T.icon;
              return (
                <li key={`${r.href}-${i}`}>
                  <Link
                    href={r.href}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition active:scale-[0.98]"
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${T.color}`}
                      aria-hidden
                    >
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold leading-6 text-slate-800">
                        {r.title}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {T.label}
                      </span>
                    </span>
                    <FaChevronLeft
                      className="shrink-0 text-xs text-slate-300"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
