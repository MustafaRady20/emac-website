import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "green" | "outline" | "outline-light";
type Size = "md" | "sm";

const styles: Record<Variant, string> = {
  gold: "bg-gold-500 text-white hover:bg-gold-600",
  green: "bg-brand-900 text-white hover:bg-brand-800",
  outline: "border border-black/25 text-ink hover:border-brand-900 hover:bg-brand-900 hover:text-white",
  "outline-light": "border border-white/80 text-white hover:bg-white hover:text-brand-900",
};

/** The circled arrow drawn on the design's buttons (points left = forward in RTL). */
export function CircleArrow({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="14" cy="14" r="12.5" />
      <path d="M20 14H8.5M13 9l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Rounded button with the text first and the circled arrow at the end, as in the design. */
export default function ArrowButton({
  href, children, variant = "gold", size = "md", external = false, arrow = true,
}: { href: string; children: ReactNode; variant?: Variant; size?: Size; external?: boolean; arrow?: boolean }) {
  const dims = size === "md" ? "h-14 min-w-40 gap-6 ps-6 pe-4 text-lg" : "h-12 gap-3 ps-5 pe-3 text-base";
  const cls = `group inline-flex items-center justify-between rounded-2xl font-bold transition ${dims} ${styles[variant]}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <span className="transition group-hover:-translate-x-1"><CircleArrow className={size === "md" ? "size-7" : "size-6"} /></span>}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
