"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaHouse,
  FaCalendarDays,
  FaUserDoctor,
  FaBookOpen,
  FaTableCellsLarge,
} from "react-icons/fa6";

const items = [
  { href: "/", label: "خانه", icon: FaHouse },
  { href: "/doctors", label: "پزشکان", icon: FaUserDoctor },
  { href: "/schedule", label: "نوبت", icon: FaCalendarDays },
  { href: "/parent-education", label: "آموزش", icon: FaBookOpen },
  { href: "/services", label: "خدمات", icon: FaTableCellsLarge },
];

export default function BottomNav() {
  const pathname = usePathname();
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      aria-label="منوی اصلی"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {items.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[11px] font-bold leading-4 transition ${
                  active ? "text-blue-700" : "text-slate-400"
                }`}
              >
                <span
                  className={`grid h-7 w-12 place-items-center rounded-full text-xl transition ${
                    active ? "bg-blue-50" : ""
                  }`}
                >
                  <Icon />
                </span>
                <span className="whitespace-nowrap">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
