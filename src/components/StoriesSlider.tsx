"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface Story { title: string; body: string; image: string; href: string }

/** "أخبار تُلهمك": a photo with a white card overlapping it, and the dots below (the active one stretched). */
export default function StoriesSlider({ stories }: { stories: Story[] }) {
  const [i, setI] = useState(0);
  const n = stories.length;
  useEffect(() => {
    if (n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => clearInterval(t);
  }, [n]);
  const s = stories[i];

  return (
    <div>
      <div key={i} className="animate-rise relative grid items-center lg:grid-cols-2">
        <div className="relative z-10 rounded-[20px] bg-white p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.18)] max-lg:order-2 max-lg:mx-4 max-lg:-mt-16 lg:-ms-0 lg:-me-20 lg:mt-14 md:p-12">
          <h3 className="text-[2rem] font-bold leading-tight text-brand-900">{s.title}</h3>
          <p className="line-clamp-3 mt-5 text-xl leading-10 text-ink/70">{s.body}</p>
          <Link href={s.href}
            className="mt-8 inline-flex h-14 items-center gap-2 rounded-2xl bg-gold-500 px-6 text-lg font-bold text-white transition hover:bg-gold-600">
            شاهد باقي القصة
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
        <div className="aspect-[680/412] overflow-hidden rounded-[20px] bg-brand-800 lg:order-first lg:col-start-2 lg:row-start-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.image} alt="" className="size-full object-cover" />
        </div>
      </div>
      {n > 1 && (
        <div className="mt-16 flex justify-center gap-2" role="tablist" aria-label="القصص">
          {stories.map((st, k) => (
            <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={st.title} onClick={() => setI(k)}
              className={`h-3 rounded-full transition-all ${k === i ? "w-12 bg-brand-900" : "w-3 bg-black/15 hover:bg-black/30"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
