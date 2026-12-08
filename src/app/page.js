import Link from "next/link";
import HomeHero from "@/components/home/HomeHero";
import HomeTopics from "@/components/home/HomeTopics";
import HomePromo from "@/components/home/HomePromo";
import { tiles } from "@/data/home";

export default function Home() {
  return (
    <div className="bg-linear-to-b from-sky-50/80 to-white">
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-4 md:py-6">
        <HomeHero />

        {/* کادرهای اصلی */}
        <section className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-4">
          {tiles.map((t) => (
            <Link
              key={t.id}
              href={t.href}
              className={`group flex min-h-28 flex-col items-center justify-center gap-2 rounded-3xl bg-linear-to-br ${t.bg} p-3 text-center shadow-sm ring-1 ${t.ring} transition duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-95 md:min-h-32`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.image}
                alt=""
                draggable={false}
                className="h-12 w-auto object-contain md:h-14"
              />
              <h2 className="text-[13px] font-extrabold leading-5 text-blue-950">
                {t.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
            </Link>
          ))}
        </section>

        <HomeTopics />
        <HomePromo />
      </div>
    </div>
  );
}
