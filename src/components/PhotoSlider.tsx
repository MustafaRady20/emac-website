"use client";

import { useState, type ReactNode } from "react";

export interface Slide { image: string; caption?: string }

/** Full-width photo slider with a dark veil, centered text, side arrows and bar indicators, as in the design. */
export default function PhotoSlider({ slides, title, children }: { slides: Slide[]; title: string; children?: ReactNode }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  if (!n) return null;
  const move = (d: number) => setI((x) => (x + d + n) % n);
  const s = slides[i];
  const arrow = "absolute top-1/2 grid size-14 -translate-y-1/2 place-items-center text-white/90 hover:text-white";

  return (
    <section className="relative isolate h-[28rem] overflow-hidden text-white md:h-[40rem]" aria-roledescription="carousel" aria-label={title}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={i} src={s.image} alt={s.caption || ""} className="animate-rise absolute inset-0 -z-10 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden="true" />
      <div className="mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-16 text-center">
        <h2 className="text-5xl font-bold">{title}</h2>
        {s.caption && <p className="mt-4 text-xl leading-9 text-white/90">{s.caption}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
      {n > 1 && (
        <>
          <button type="button" onClick={() => move(-1)} aria-label="السابق" className={`${arrow} right-6`}>
            <svg viewBox="0 0 24 24" className="size-12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M9 4l8 8-8 8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" onClick={() => move(1)} aria-label="التالي" className={`${arrow} left-6`}>
            <svg viewBox="0 0 24 24" className="size-12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M15 4l-8 8 8 8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="absolute inset-x-0 bottom-7 flex justify-center gap-0.5">
            {slides.slice(0, 8).map((_, k) => (
              <button key={k} type="button" onClick={() => setI(k)} aria-label={`الصورة ${k + 1}`}
                className={`h-1.5 w-16 transition ${k === i ? "bg-white" : "bg-white/35 hover:bg-white/60"}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
