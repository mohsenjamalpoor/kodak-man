import Link from "next/link";
import {
  FaArrowLeft,
  FaChevronLeft,
  FaClock,
  FaCommentDots,
} from "react-icons/fa6";
import { eduTopics, latest } from "@/data/eduHub";

export const metadata = { title: "آموزش به والدین" };

function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <h2 className="shrink-0 text-lg font-extrabold text-blue-950">
        {children}
      </h2>
      <span className="h-px flex-1 bg-linear-to-l from-blue-200 to-transparent" />
      {action}
    </div>
  );
}

export default function Page() {
  return (
    <div className="bg-linear-to-b from-sky-50/80 to-white">
      <div className="mx-auto max-w-5xl space-y-7 px-4 py-4 md:py-6">
        {/* ------------ هیرو ------------ */}
        <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-sky-50 via-blue-50 to-sky-100 shadow-lg shadow-sky-100 ring-1 ring-sky-100">
          <div className="relative h-[clamp(10.5rem,44vw,16rem)] md:h-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/edu/hero-mom.webp"
              alt=""
              draggable={false}
              className="absolute bottom-0 left-0 h-full w-[54%] object-cover object-[49%_30%] md:w-[55%] md:object-left"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/edu/hero-art.webp"
              alt=""
              draggable={false}
              className="pointer-events-none absolute bottom-0 right-0 hidden h-[78%] w-auto md:block"
            />

            <div className="relative flex h-full flex-col items-start justify-center gap-1.5 pe-[52%] ps-3 md:gap-3 md:pe-[27%] md:ps-8">
              <span className="rounded-full bg-sky-200/70 px-2.5 py-0.5 text-[10px] font-bold text-blue-900 md:px-3 md:py-1 md:text-sm">
                راهنمایی مطمئن برای والدین
              </span>
              <h1 className="text-[clamp(1.35rem,6.6vw,1.9rem)] font-extrabold leading-tight text-blue-950 md:text-5xl">
                آموزش به والدین
              </h1>
              <p className="hidden text-base leading-8 text-blue-900/80 md:block">
                با اطلاعات علمی و کاربردی، از سلامت و رشد فرزندتان بهترین مراقبت
                را داشته باشید.
              </p>
              <a
                href="#latest"
                className="mt-0.5 inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-4 py-2 text-[11px] font-bold text-white shadow-lg shadow-blue-700/25 transition active:scale-95 md:mt-1 md:gap-2 md:px-6 md:py-3 md:text-sm"
              >
                <FaArrowLeft className="text-[9px] md:text-[11px]" />
                مشاهده همه مطالب
              </a>
            </div>
          </div>
        </section>

        {/* ------------ موضوعات آموزشی ------------ */}
        <section>
          <SectionTitle>موضوعات آموزشی</SectionTitle>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
            {eduTopics.map((t) => {
              const cls = `group relative flex min-h-44 flex-col items-center justify-between rounded-3xl bg-linear-to-br ${t.bg} p-3 pb-3 text-center shadow-sm ring-1 ${t.ring} transition duration-200`;
              const inner = (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.image}
                    alt=""
                    className="h-20 w-auto object-contain"
                  />
                  <h3 className="mt-2 text-[13px] font-extrabold leading-5 text-blue-950">
                    {t.lines.map((l, k) => (
                      <span key={k} className="block">
                        {l}
                      </span>
                    ))}
                  </h3>
                  {t.href ? (
                    <span className="mt-2 grid h-8 w-8 place-items-center rounded-full bg-white text-blue-700 shadow">
                      <FaChevronLeft className="text-xs" />
                    </span>
                  ) : (
                    <span className="mt-2 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold text-slate-400">
                      به‌زودی
                    </span>
                  )}
                </>
              );
              return t.href ? (
                <Link
                  key={t.id}
                  href={t.href}
                  className={`${cls} hover:-translate-y-1 hover:shadow-xl active:scale-95`}
                >
                  {inner}
                </Link>
              ) : (
                <div key={t.id} className={`${cls} opacity-75`}>
                  {inner}
                </div>
              );
            })}
          </div>
        </section>

        {/* ------------ جدیدترین مطالب ------------ */}
        <section id="latest" className="scroll-mt-20">
          <SectionTitle
            action={
              <Link
                href="/parent-education/t/growth"
                className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm ring-1 ring-sky-100 sm:inline-flex"
              >
                <FaArrowLeft className="text-[10px]" />
                مشاهده همه مطالب
              </Link>
            }
          >
            جدیدترین مطالب آموزشی
          </SectionTitle>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {latest.map((a) => (
              <Link
                key={a.id}
                href={a.href}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-sky-100 transition duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-95"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 top-2 rounded-full bg-sky-100/95 px-2.5 py-1 text-[10px] font-bold text-blue-800 shadow-sm">
                    {a.pill}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3">
                  <h3 className="text-[13px] font-extrabold leading-6 text-blue-950">
                    {a.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 min-h-10 text-[11px] leading-5 text-slate-500">
                    {a.text}
                  </p>
                  <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1.5 text-[11px] font-bold text-blue-700">
                    <FaClock className="text-[10px]" />
                    مطالعه مطلب
                    <FaArrowLeft className="text-[9px]" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ------------ مشاوره ------------ */}
        <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-sky-50 via-blue-50 to-sky-100 shadow-sm ring-1 ring-sky-100">
          <div className="relative flex min-h-48 items-center md:min-h-56">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/edu/cta-doctor.webp"
              alt=""
              draggable={false}
              className="pointer-events-none absolute bottom-0 left-0 h-full w-[34%] object-contain object-left-bottom md:w-[30%]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/edu/cta-deco.webp"
              alt=""
              draggable={false}
              className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-auto md:block"
            />
            <div className="relative flex w-full flex-col items-center gap-2 px-4 py-6 text-center ps-[36%] md:ps-4 md:gap-3">
              <h2 className="text-sm font-extrabold leading-7 text-blue-950 min-[400px]:text-base md:text-2xl">
                سؤال یا نگرانی درباره سلامت فرزندتان دارید؟
              </h2>
              <p className="text-[11px] leading-5 text-blue-900/80 md:text-base">
                با مشاوران و متخصصان ما در ارتباط باشید.
              </p>
              <Link
                href="/contact"
                className="mt-1 inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-700/25 transition active:scale-95 md:px-8 md:py-3 md:text-sm"
              >
                <FaArrowLeft className="text-[10px]" />
                مشاوره با متخصص
                <FaCommentDots className="text-base" />
              </Link>
            </div>
          </div>
        </section>

        <p className="rounded-2xl bg-slate-100 p-4 text-xs leading-6 text-slate-500">
          مطالب این بخش جنبه آموزشی دارند و جایگزین مشاوره پزشک نیستند.
        </p>
      </div>
    </div>
  );
}
