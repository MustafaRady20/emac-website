"use client";

import { useState } from "react";

/** The design's detail header: a large photo with a row of thumbnails under it. */
export default function CaravanShowcase({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  if (!images.length) {
    return <div className="plus-field grid aspect-[496/250] place-items-center rounded-[20px] bg-brand-900 text-3xl font-bold text-white">{title}</div>;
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
