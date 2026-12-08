"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  FaCalendarDays,
  FaUserDoctor,
  FaBookOpen,
  FaPills,
  FaChartSimple,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";
import { heroSlides } from "@/data/home";

const INTERVAL = 5000;

const icons = {
  calendar: FaCalendarDays,
  doctor: FaUserDoctor,
  book: FaBookOpen,
  pill: FaPills,
  chart: FaChartSimple,
};

function Slide({ s, active }) {
  const Icon = icons[s.icon] ?? FaCalendarDays;

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-linear-to-br from-sky-200 via-sky-100 to-blue-100"
      aria-hidden={!active}
    >
      <span className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/50" />
      <span className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-white/40" />

      {s.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={s.image}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div className="relative z-10 flex h-full max-w-lg flex-col justify-center gap-3 p-8 sm:p-12">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-sky-600 shadow-sm">
          <Icon className="h-6 w-6" aria-hidden />
        </span>

        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          {s.title}
        </h2>

        {s.description ? (
          <p className="text-sm text-slate-700 sm:text-base">{s.description}</p>
        ) : null}

        {s.href ? (
          <Link
            href={s.href}
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
          >
            {s.cta ?? "بیشتر بدانید"}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export default function HeroSlider() {
  const count = heroSlides?.length ?? 0;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (next) => setIndex((i) => (count ? (next + count) % count : 0)),
    [count],
  );

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, count]);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (count === 0) return null;

  return (
    <section
      className="relative h-[320px] w-full overflow-hidden rounded-3xl shadow-lg sm:h-[400px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="اسلایدر اصلی"
    >
      {heroSlides.map((s, i) => (
        <div
          key={s.id ?? i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} / ${count}`}
          inert={i !== index}
        >
          <Slide s={s} active={i === index} />
        </div>
      ))}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="اسلاید قبلی"
            className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-sky-700 shadow backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <FaChevronLeft className="h-4 w-4" aria-hidden />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="اسلاید بعدی"
            className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-sky-700 shadow backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <FaChevronRight className="h-4 w-4" aria-hidden />
          </button>

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {heroSlides.map((s, i) => (
              <button
                key={s.id ?? i}
                type="button"
                onClick={() => go(i)}
                aria-label={`رفتن به اسلاید ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-6 bg-sky-600"
                    : "w-2.5 bg-slate-400/60 hover:bg-slate-500"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
