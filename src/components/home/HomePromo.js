"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { promoSlides } from "@/data/home";

const INTERVAL = 5000;

function SlideBody({ s }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-linear-to-br from-amber-100 via-yellow-100 to-amber-200">
      <span className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-white/40" />

      {s.kind === "photo" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={s.image}
          alt=""
          draggable={false}
          className="absolute bottom-0 right-0 h-full w-[52%] object-cover object-left"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={s.image}
          alt=""
          draggable={false}
          className="absolute right-6 top-1/2 h-24 w-auto -translate-y-1/2 object-contain drop-shadow-lg md:right-12 md:h-32"
        />
      )}

      {s.ad && (
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
          تبلیغ
        </span>
      )}

      <div className="relative flex h-full flex-col items-start justify-center gap-1 pb-4 pe-[50%] ps-14 md:gap-2 md:ps-20">
        <h2 className="text-lg font-extrabold leading-tight text-blue-950 md:text-3xl">
          {s.title}
        </h2>
        {s.sub && (
          <p className="text-xs font-bold text-blue-900 md:text-lg">{s.sub}</p>
        )}
        <p className="text-[11px] leading-5 text-blue-900/80 md:text-base">
          {s.text}
        </p>
        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-blue-800 px-3.5 py-1.5 text-[11px] font-bold text-white shadow md:px-5 md:py-2 md:text-sm">
          {s.cta}
        </span>
      </div>
    </div>
  );
}

function Slide({ s, active }) {
  const external = /^https?:/.test(s.href);
  const common = {
    className: "block h-full w-full",
    tabIndex: active ? 0 : -1,
  };
  return external ? (
    <a
      href={s.href}
      target="_blank"
      rel={s.ad ? "noopener noreferrer sponsored" : "noopener noreferrer"}
      {...common}
    >
      <SlideBody s={s} />
    </a>
  ) : (
    <Link href={s.href} {...common}>
      <SlideBody s={s} />
    </Link>
  );
}

export default function HomePromo() {
  const n = promoSlides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => clearInterval(t);
  }, [paused, n]);

  const go = (d) => setI((v) => (v + d + n) % n);

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) go(dx > 0 ? 1 : -1);
    setPaused(false);
  };

  if (n === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="بنر"
      className="relative overflow-hidden rounded-3xl shadow-md shadow-amber-100 ring-1 ring-amber-100"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(${i * 100}%)` }}
      >
        {promoSlides.map((s, idx) => (
          <div
            key={s.id}
            className="h-40 w-full shrink-0 md:h-52"
            aria-hidden={idx !== i}
          >
            <Slide s={s} active={idx === i} />
          </div>
        ))}
      </div>

      {n > 1 && (
        <>
          <button
            aria-label="قبلی"
            onClick={() => go(-1)}
            className="absolute right-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white text-blue-800 shadow-md active:scale-90"
          >
            <FaChevronRight className="text-xs" />
          </button>
          <button
            aria-label="بعدی"
            onClick={() => go(1)}
            className="absolute left-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white text-blue-800 shadow-md active:scale-90"
          >
            <FaChevronLeft className="text-xs" />
          </button>
          <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
            {promoSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setI(idx)}
                aria-label={`اسلاید ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === i
                    ? "w-5 bg-blue-800"
                    : "w-2 bg-white ring-1 ring-blue-300"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
