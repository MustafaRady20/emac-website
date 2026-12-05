"use client";

import { useCallback, useEffect, useState } from "react";
import { mediaUrl, type PublicMedia } from "@/lib/api";

function Lightbox({ images, index, onClose, onMove }: {
  images: PublicMedia[]; index: number; onClose: () => void; onMove: (i: number) => void;
}) {
  const many = images.length > 1;
  const prev = useCallback(() => onMove((index - 1 + images.length) % images.length), [index, images.length, onMove]);
  const next = useCallback(() => onMove((index + 1) % images.length), [index, images.length, onMove]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (many && e.key === "ArrowLeft") next();   // RTL: left = forward
      else if (many && e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; };
  }, [onClose, prev, next, many]);

  const img = images[index];
  const btn = "grid size-12 shrink-0 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25";
  return (
    <div role="dialog" aria-modal="true" aria-label="عرض الصورة" onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4">
      <div className="flex items-center justify-between text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
        <span>{many ? `${(index + 1).toLocaleString("ar-EG")} / ${images.length.toLocaleString("ar-EG")}` : ""}</span>
        <button type="button" onClick={onClose} aria-label="إغلاق" className={btn}>✕</button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-3">
        {many && <button type="button" aria-label="السابق" className={btn} onClick={(e) => { e.stopPropagation(); prev(); }}>›</button>}
        <figure className="flex h-full min-w-0 flex-1 flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mediaUrl(img.src)!} alt={img.caption || "صورة من القافلة"} className="max-h-[80vh] max-w-full rounded-xl object-contain" />
          {img.caption && <figcaption className="mt-3 text-center text-sm text-white/85">{img.caption}</figcaption>}
        </figure>
        {many && <button type="button" aria-label="التالي" className={btn} onClick={(e) => { e.stopPropagation(); next(); }}>‹</button>}
      </div>
    </div>
  );
}

/** Photos (open in a viewer), uploaded videos and YouTube/Facebook videos of a caravan. */
export default function MediaGallery({ media }: { media: PublicMedia[] }) {
  const images = media.filter((m) => m.kind === "image");
  const videos = media.filter((m) => m.kind !== "image");
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-12">
      {videos.length > 0 && (
        <section>
          <h2 className="mb-5 text-2xl font-extrabold text-brand-900">فيديوهات</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {videos.map((v) => (
              <figure key={v._id} className="overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-35px_rgba(20,51,33,0.5)]">
                <div className="aspect-video bg-black">
                  {v.kind === "video" ? (
                    <video src={mediaUrl(v.src)!} controls preload="metadata" playsInline className="size-full" />
                  ) : (
                    <iframe src={v.embedUrl} title={v.caption || "فيديو"} loading="lazy" className="size-full" allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin" />
                  )}
                </div>
                {v.caption && <figcaption className="p-4 text-sm leading-7 text-ink/80">{v.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {images.length > 0 && (
        <section>
          <h2 className="mb-5 text-2xl font-extrabold text-brand-900">صور القافلة</h2>
          <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
            {images.map((m, i) => (
              <button key={m._id} type="button" onClick={() => setOpen(i)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-brand-100 text-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaUrl(m.src)!} alt={m.caption || "صورة من القافلة"} loading="lazy"
                  className="w-full transition duration-500 group-hover:scale-105" />
                {m.caption && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-xs text-white">{m.caption}</span>
                )}
              </button>
            ))}
          </div>
        </section>
      )}

      {open !== null && <Lightbox images={images} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </div>
  );
}
