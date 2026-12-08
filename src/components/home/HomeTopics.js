"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaChevronLeft } from "react-icons/fa6";
import { topics } from "@/data/home";

export default function HomeTopics() {
  const ref = useRef(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setCanScroll(el.scrollWidth > el.clientWidth + 4);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-blue-950 md:text-lg">
          <span className="h-6 w-1.5 rounded-full bg-violet-500" />
          موضوعات پرکاربرد برای والدین
        </h2>
        <Link
          href="/parent-education"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-blue-700 shadow-sm ring-1 ring-sky-100 transition active:scale-95"
        >
          <FaChevronLeft className="text-[9px]" />
          مشاهده همه
        </Link>
      </div>

      <div className="relative">
        <div
          ref={ref}
          className="flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {topics.map((t) => (
            <Link
              key={t.id}
              href={t.href}
              className={`group flex w-[31%] min-w-28 shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-linear-to-br ${t.bg} shadow-sm ring-1 ${t.ring} transition duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-95 md:min-w-40 md:flex-1`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.image}
                alt=""
                draggable={false}
                className="h-24 w-full object-cover object-top md:h-32"
              />
              <h3 className="px-2 pb-3 pt-1 text-center text-[13px] font-extrabold leading-5 text-blue-950">
                {t.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h3>
            </Link>
          ))}
        </div>

        {canScroll && (
          <button
            aria-label="بعدی"
            onClick={() =>
              ref.current?.scrollBy({ left: -240, behavior: "smooth" })
            }
            className="absolute left-0 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-blue-800 shadow-lg ring-1 ring-sky-100 active:scale-90"
          >
            <FaChevronLeft />
          </button>
        )}
      </div>
    </section>
  );
}
