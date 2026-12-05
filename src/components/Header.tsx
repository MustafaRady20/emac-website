"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/caravans", label: "قوافلنا" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-3xl border border-black/5 bg-white/90 px-5 py-3 shadow-[0_10px_40px_-15px_rgba(20,51,33,0.25)] backdrop-blur">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="القائمة الرئيسية">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${isActive(n.href) ? "bg-gold-500 text-white" : "text-brand-900 hover:bg-brand-50"}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/volunteer"
            className="hidden rounded-2xl bg-brand-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-800 sm:inline-flex">
            تطوّع معنا
          </Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="القائمة"
            className="grid size-10 place-items-center rounded-xl text-brand-900 hover:bg-brand-50 md:hidden">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl bg-white p-3 shadow-xl md:hidden" aria-label="القائمة">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className={`rounded-xl px-4 py-3 text-sm font-bold ${isActive(n.href) ? "bg-gold-500 text-white" : "text-brand-900 hover:bg-brand-50"}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/volunteer" className="rounded-xl bg-brand-900 px-4 py-3 text-sm font-bold text-white">تطوّع معنا</Link>
        </nav>
      )}
    </header>
  );
}
