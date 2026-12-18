"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import Logo from "./Logo";
import { ORG } from "@/lib/content";

const icon = (d: ReactNode, cls = "size-5") => (
  <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);

const NAV = [
  { href: "/", label: "الرئيسية", icon: <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20" /> },
  { href: "/about", label: "نبذة عنا", icon: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></> },
  { href: "/caravans", label: "قوافلنا", icon: <path d="M3 16V7h11v9M14 10h4l3 3v3h-7M7.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" /> },
  { href: "/volunteer", label: "تطوّع معنا", icon: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /> },
];

const HAND = <><path d="M3 15h3l4.5 2.5c.9.5 2 .4 2.8-.2L19 13a1.5 1.5 0 0 0-2-2.2l-3.2 2.2M6 15v5H3v-5M10 13.5h3.5a1.5 1.5 0 0 0 0-3H10.8L8.5 9.6A3 3 0 0 0 7 9.5H6" /><circle cx="15" cy="5.5" r="2.5" /></>;
const PHONE = <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />;
const FACEBOOK = (
  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
  </svg>
);

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll and close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      {/* Info strip: scrolls away with the page */}
      <div className="hidden bg-brand-950 text-white/80 md:block">
        <div className="mx-auto flex h-11 max-w-[80rem] items-center justify-between px-6 text-base">
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-gold-400" aria-hidden="true" />
            {ORG.tagline} — {ORG.registration.replace(/\.$/, "")}
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${ORG.phone}`} className="flex items-center gap-2 transition hover:text-gold-400">
              {icon(PHONE, "size-4")}<span dir="ltr">{ORG.phone}</span>
            </a>
            <span className="h-4 w-px bg-white/20" aria-hidden="true" />
            <a href={ORG.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" className="transition hover:text-gold-400">{FACEBOOK}</a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-40 px-3 transition-[padding] duration-300 sm:px-4 ${scrolled ? "pt-2" : "pt-4"}`}>
        <div className={`relative mx-auto flex max-w-[80rem] items-center justify-between gap-4 rounded-[22px] border px-4 transition-all duration-300 sm:px-5 ${scrolled
          ? "h-[4.5rem] border-black/5 bg-white/85 shadow-[0_14px_40px_-14px_rgba(15,36,22,0.35)] backdrop-blur-xl"
          : "h-[5.5rem] border-black/[0.06] bg-white shadow-[0_10px_30px_-12px_rgba(15,36,22,0.18)]"}`}>

          {/* Gold accent line along the top edge */}
          <span className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-l from-transparent via-gold-500/70 to-transparent" aria-hidden="true" />

          <div className={`origin-right transition-transform duration-300 ${scrolled ? "scale-90" : ""}`}><Logo /></div>

          <nav className="hidden lg:block" aria-label="القائمة الرئيسية">
            <ul className="flex items-center gap-1 rounded-2xl bg-cream p-1.5 ring-1 ring-black/5">
              {NAV.slice(0, 3).map((n) => {
                const active = isActive(n.href);
                return (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={active ? "page" : undefined}
                      className={`relative flex h-11 items-center rounded-xl px-6 text-xl font-medium transition ${active
                        ? "bg-white font-bold text-brand-900 shadow-[0_4px_14px_-6px_rgba(15,36,22,0.35)]"
                        : "text-ink/70 hover:bg-white/60 hover:text-brand-900"}`}>
                      {n.label}
                      {active && <span className="absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold-500" aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a href={`tel:${ORG.phone}`} aria-label={`اتصل بنا ${ORG.phone}`}
              className="hidden h-12 items-center gap-2.5 rounded-2xl border border-black/10 px-4 text-lg font-bold text-brand-900 transition hover:border-brand-900 hover:bg-brand-50 xl:inline-flex">
              <span className="grid size-8 place-items-center rounded-full bg-brand-900 text-white">{icon(PHONE, "size-4")}</span>
              تواصل معنا
            </a>
            <Link href="/volunteer" aria-current={isActive("/volunteer") ? "page" : undefined}
              className={`group hidden h-12 items-center gap-2.5 rounded-2xl bg-gold-500 ps-4 pe-5 text-lg font-bold text-white shadow-[0_10px_24px_-10px_rgba(192,134,31,0.9)] transition hover:-translate-y-0.5 hover:bg-gold-600 sm:inline-flex ${isActive("/volunteer") ? "ring-4 ring-gold-500/25" : ""}`}>
              <span className="transition group-hover:scale-110">{icon(HAND, "size-6")}</span>
              تطوّع معنا
            </Link>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              className={`grid size-12 place-items-center rounded-2xl transition lg:hidden ${open ? "bg-brand-900 text-white" : "bg-cream text-brand-900 ring-1 ring-black/5 hover:bg-brand-50"}`}>
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d={open ? "M6 6l12 12" : "M4 7h16"} className="transition-all" />
                <path d={open ? "M18 6 6 18" : "M4 12h16"} className="transition-all" />
                {!open && <path d="M10 17h10" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <>
            <button type="button" aria-label="إغلاق القائمة" onClick={() => setOpen(false)}
              className="fixed inset-0 -z-10 bg-brand-950/40 backdrop-blur-sm lg:hidden" />
            <nav id="mobile-menu" aria-label="القائمة"
              className="animate-rise mx-auto mt-2 max-w-[80rem] overflow-hidden rounded-[22px] bg-white p-3 shadow-[0_24px_60px_-20px_rgba(15,36,22,0.5)] lg:hidden">
              <ul className="grid gap-1">
                {NAV.map((n) => {
                  const active = isActive(n.href);
                  return (
                    <li key={n.href}>
                      <Link href={n.href} aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-4 rounded-2xl px-4 py-3 text-2xl font-medium transition ${active ? "bg-brand-900 text-white" : "text-ink hover:bg-cream"}`}>
                        <span className={`grid size-10 place-items-center rounded-xl ${active ? "bg-white/10 text-gold-400" : "bg-cream text-brand-800"}`}>{icon(n.icon)}</span>
                        {n.label}
                        <svg viewBox="0 0 20 20" className={`ms-auto size-5 ${active ? "text-gold-400" : "text-black/25"}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-black/5 pt-3">
                <a href={`tel:${ORG.phone}`} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-cream text-lg font-bold text-brand-900 ring-1 ring-black/5">
                  {icon(PHONE)} اتصل بنا
                </a>
                <a href={ORG.facebook} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-brand-900 text-lg font-bold text-white">
                  {FACEBOOK} فيسبوك
                </a>
              </div>
            </nav>
          </>
        )}
      </header>
    </>
  );
}
