"use client";

import Link from "next/link";
import { useState } from "react";

export interface HarvestItem { title: string; image: string; href?: string }

const Leaf = () => (
  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-b from-lime-500 to-green-700 text-white" aria-hidden="true">
    <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor"><path d="M13 3C7 3 4 6 4 10c0 .9.2 1.7.5 2.3L3 14l1 1 1.6-1.5c.6.3 1.4.5 2.4.5 4 0 6-3.5 5-11Zm-5 7.5 3-3.5-3 2.4V10.5Z" /></svg>
  </span>
);

/** "حصاد عطائكم": the middle card large and white, the cards on each side dimmed with round arrows. */
export default function HarvestCarousel({ items }: { items: HarvestItem[] }) {
  const n = items.length;
  const [i, setI] = useState(0);
  const at = (k: number) => items[((k % n) + n) % n];
  const move = (d: number) => setI((x) => (x + d + n) % n);
  const center = at(i);

  const side = (item: HarvestItem, d: number, label: string, arrow: string) => (
    <div className="relative hidden w-[28%] shrink-0 overflow-hidden rounded-[20px] bg-white/10 sm:block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image} alt="" className="h-56 w-full object-cover opacity-30" />
      <div className="flex items-center gap-2 px-4 py-3 text-sm text-white/40"><Leaf />{item.title}</div>
      <button type="button" onClick={() => move(d)} aria-label={label}
        className="absolute top-28 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-900 shadow-lg hover:bg-gold-100">
        <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d={arrow} strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );

  const cardCls = "animate-rise w-full max-w-md shrink-0 overflow-hidden rounded-[20px] border border-white/60 bg-white sm:w-[46%]";
  const cardBody = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={center.image} alt="" className="h-56 w-full object-cover" />
      <div className="flex items-center gap-2 px-4 py-4 text-xl font-medium text-ink"><Leaf />{center.title}</div>
    </>
  );

  return (
    <div className="flex items-start justify-center gap-6">
      {n > 1 && side(at(i - 1), -1, "السابق", "M8 5l5 5-5 5")}
      {center.href ? (
        <Link href={center.href} key={i} className={cardCls}>{cardBody}</Link>
      ) : (
        <div key={i} className={cardCls}>{cardBody}</div>
      )}
      {n > 1 && side(at(i + 1), 1, "التالي", "M12 5l-5 5 5 5")}
    </div>
  );
}
