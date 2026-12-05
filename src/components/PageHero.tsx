import type { ReactNode } from "react";

/** Green title band at the top of inner pages. */
export default function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative -mt-24 overflow-hidden bg-brand-900 pt-36 pb-16 text-white">
      <div className="plus-field pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6">
        {eyebrow && <p className="mb-3 text-lg font-extrabold text-gold-400">{eyebrow}</p>}
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-3xl text-base leading-8 text-white/85">{children}</div>}
      </div>
    </section>
  );
}
