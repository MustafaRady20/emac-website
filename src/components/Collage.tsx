import { mediaUrl } from "@/lib/api";

/**
 * Three tall staggered photos with the "+" column beside them, as in the design's green section.
 * Uses photos of published caravans; until there are three, fills the rest with the association's
 * photos from the design (public/design).
 */
const FALLBACK = ["/design/collage-3.jpg", "/design/collage-2.jpg", "/design/collage-1.jpg"];
const OFFSETS = ["mt-10", "mt-0", "mt-20"]; // right → left in RTL

export default function Collage({ images }: { images: string[] }) {
  const tiles = [0, 1, 2].map((i) => mediaUrl(images[i]) ?? FALLBACK[i]);
  return (
    <div className="flex items-start gap-4 sm:gap-5">
      {tiles.map((src, i) => (
        <div key={i} className={`${OFFSETS[i]} aspect-[174/384] w-full max-w-44 overflow-hidden rounded-[20px] bg-brand-700`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" loading="lazy" className="size-full object-cover" />
        </div>
      ))}
      <div className="hidden shrink-0 grid-cols-2 gap-x-5 gap-y-3 self-center text-xl leading-none sm:grid" aria-hidden="true">
        {["text-white", "text-white", "text-gold-400", "text-white", "text-white", "text-white", "text-white", "text-gold-400", "text-gold-400", "text-white", "text-white", "text-white"].map((c, i) => (
          <span key={i} className={c}>+</span>
        ))}
      </div>
    </div>
  );
}
