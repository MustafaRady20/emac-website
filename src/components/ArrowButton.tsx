import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "green" | "outline" | "outline-light";

const styles: Record<Variant, string> = {
  gold: "bg-gold-500 text-white hover:bg-gold-600 shadow-lg shadow-gold-500/25",
  green: "bg-brand-900 text-white hover:bg-brand-800 shadow-lg shadow-brand-900/20",
  outline: "border-2 border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white",
  "outline-light": "border-2 border-white/70 text-white hover:bg-white hover:text-brand-900",
};

/** Pill button with the round arrow icon used throughout the design. */
export default function ArrowButton({
  href, children, variant = "gold", external = false,
}: { href: string; children: ReactNode; variant?: Variant; external?: boolean }) {
  const cls = `group inline-flex items-center gap-3 rounded-2xl py-2.5 ps-5 pe-2.5 text-sm font-bold transition ${styles[variant]}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="grid size-8 place-items-center rounded-full border border-current/40 transition group-hover:-translate-x-0.5">
        <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
