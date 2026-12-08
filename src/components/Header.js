"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaBars, FaXmark, FaMagnifyingGlass } from "react-icons/fa6";
import SearchOverlay from "@/components/SearchOverlay";
import { navLinks } from "@/lib/utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const pathname = usePathname();

  const closeSearch = useCallback(() => setSearch(false), []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // بستن منو و جستجو با تغییر مسیر
  useEffect(() => {
    setOpen(false);
    setSearch(false);
  }, [pathname]);

  // جلوگیری از اسکرول بدنه وقتی منوی موبایل بازه
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const openSearch = () => {
    setOpen(false);
    setSearch(true);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur">
      {/* موبایل: همبرگر (راست) | لوگو و نام (وسط) | جستجو (چپ) */}
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-2 px-3 sm:px-4 lg:flex lg:justify-between lg:gap-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl text-blue-900 transition hover:bg-slate-100 active:scale-95 lg:hidden"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? (
            <FaXmark size={22} aria-hidden />
          ) : (
            <FaBars size={22} aria-hidden />
          )}
        </button>

        <Link
          href="/"
          className="flex min-w-0 items-center justify-center gap-2 lg:justify-start"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/site-logo.png"
            alt="لوگوی کودک من"
            width={44}
            height={40}
            className="h-9 w-auto shrink-0"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-[17px] font-extrabold text-blue-900">
              کودک من
            </span>
            <span className="truncate text-[9px] font-medium text-slate-400 min-[380px]:text-[10px]">
              سلامتی کودک، آرامش خانواده
            </span>
          </span>
        </Link>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive(l.href)
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={openSearch}
          aria-label="جستجو"
          className="flex h-10 items-center gap-1.5 rounded-xl bg-slate-100 px-3 text-xs text-slate-400 ring-1 ring-slate-200 transition active:scale-95 lg:w-56"
        >
          <FaMagnifyingGlass
            className="shrink-0 text-sm text-blue-700"
            aria-hidden
          />
          <span className="min-w-0">جستجو...</span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="ناوبری موبایل"
          className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-3 text-sm font-medium ${
                isActive(l.href) ? "bg-blue-50 text-blue-700" : "text-slate-700"
              }`}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}

      {search && <SearchOverlay onClose={closeSearch} />}
    </header>
  );
}
