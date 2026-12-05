import { mediaUrl } from "@/lib/api";

/**
 * Three staggered rounded photos, as in the design's green section.
 * Uses photos of published caravans; until there are three, fills the rest
 * with the association's photos from the design (public/design).
 */
const FALLBACK = ["/design/collage-1.jpg", "/design/collage-2.jpg", "/design/collage-3.jpg"];

export default function Collage({ images }: { images: string[] }) {
  const tiles = [0, 1, 2].map((i) => mediaUrl(images[i]) ?? FALLBACK[i]);
  const offsets = ["mt-16", "mt-0", "mt-10"];
  return (
    <div className="relative grid grid-cols-3 items-start gap-3 sm:gap-4">
      <div className="plus-field pointer-events-none absolute -inset-6 -z-0 opacity-40" aria-hidden="true" />
      {tiles.map((src, i) => (
        <div key={i} className={`relative ${offsets[i]} aspect-[3/5] overflow-hidden rounded-[1.75rem] border-4 border-white/10 bg-brand-700 shadow-2xl`}>
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt="" loading="lazy" className="size-full object-cover" />
          ) : (
            <div className={`size-full ${["bg-gold-500/80", "bg-brand-600", "bg-white/15"][i]}`} />
          )}
        </div>
      ))}
    </div>
  );
}
