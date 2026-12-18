"use client";

import { useState } from "react";

/** The design's detail header: a large photo with a row of thumbnails under it. */
export default function CaravanShowcase({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  if (!images.length) {
    // No published photos yet: a village photo with the caravan's name, until the caravan's own photos are added
    return (
      <div className="relative isolate aspect-[496/250] overflow-hidden rounded-[20px] bg-brand-900 shadow-[0_4px_14px_rgba(0,0,0,0.25)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/design/caravans-village-road.jpg" alt="" className="absolute inset-0 -z-10 size-full object-cover" style={{ objectPosition: "center 60%" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950/90 via-brand-950/30 to-transparent" aria-hidden="true" />
        <div className="flex h-full flex-col justify-end p-6 text-white">
          <span className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-0.5 text-sm backdrop-blur">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-8 8" /></svg>
            صور القافلة قريباً
          </span>
          <p className="text-3xl font-bold">{title}</p>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="aspect-[496/250] overflow-hidden rounded-[20px] bg-brand-800 shadow-[0_4px_14px_rgba(0,0,0,0.25)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={i} src={images[i]} alt={title} className="animate-rise size-full object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-8">
          {images.slice(0, 4).map((src, k) => (
            <button key={src} type="button" onClick={() => setI(k)} aria-label={`الصورة ${k + 1}`} aria-pressed={k === i}
              className={`aspect-[100/88] overflow-hidden rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition ${k === i ? "ring-4 ring-gold-500" : "opacity-85 hover:opacity-100"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
