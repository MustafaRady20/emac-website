"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { ORG } from "@/lib/content";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "نبذة عنا" },
  { href: "/caravans", label: "قوافلنا" },
  { href: "/volunteer", label: "تطوّع معنا" },
];

const HandIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 15h3l4.5 2.5c.9.5 2 .4 2.8-.2L19 13a1.5 1.5 0 0 0-2-2.2l-3.2 2.2M6 15v5H3v-5M10 13.5h3.5a1.5 1.5 0 0 0 0-3H10.8L8.5 9.6A3 3 0 0 0 7 9.5H6" />
    <circle cx="15" cy="5.5" r="2.5" />
  </svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const darkBtn = "inline-flex h-14 items-center gap-3 rounded-2xl bg-brand-900 px-5 text-base font-bold text-white transition hover:bg-brand-800";

  return (
    <header className="sticky top-0 z-40 px-4 pt-6 pb-2">
      <div className="mx-auto flex max-w-[62.5rem] items-center justify-between gap-4 rounded-[20px] bg-white px-6 py-6 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.12)] max-md:py-3">
        <Logo />

        <nav className="hidden items-center gap-2 lg:flex" aria-label="القائمة الرئيسية">
          {NAV.slice(0, 3).map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
              className={`grid h-16 place-items-center rounded-2xl px-5 text-xl font-medium transition ${isActive(n.href) ? "bg-gold-500 text-white" : "text-ink hover:text-gold-600"}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/volunteer" className={`${darkBtn} max-sm:hidden ${isActive("/volunteer") ? "ring-4 ring-gold-500/40" : ""}`}>
            <HandIcon /> تطوّع معنا
          </Link>
          <a href={`tel:${ORG.phone}`} className={`${darkBtn} max-xl:hidden`} dir="rtl">
            <PhoneIcon /> تواصل معنا
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="القائمة"
            className="grid size-12 place-items-center rounded-2xl text-brand-900 hover:bg-brand-50 lg:hidden">
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-auto mt-2 flex max-w-[62.5rem] flex-col gap-1 rounded-[20px] bg-white p-3 shadow-xl lg:hidden" aria-label="القائمة">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className={`rounded-2xl px-5 py-3 text-xl font-medium ${isActive(n.href) ? "bg-gold-500 text-white" : "text-ink hover:bg-brand-50"}`}>
              {n.label}
            </Link>
          ))}
          <a href={`tel:${ORG.phone}`} className="rounded-2xl bg-brand-900 px-5 py-3 text-xl font-bold text-white">اتصل بنا: <span dir="ltr">{ORG.phone}</span></a>
        </nav>
      )}
    </header>
  );
}
