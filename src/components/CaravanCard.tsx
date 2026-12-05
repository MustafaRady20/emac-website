import Link from "next/link";
import { mediaUrl, type CaravanSummary } from "@/lib/api";
import { period, place } from "@/lib/format";

/** White card with photo, centered title and text, a divider and "عرض التفاصيل", as in the design's events grid. */
export default function CaravanCard({ c }: { c: CaravanSummary }) {
  const cover = mediaUrl(c.cover);
  const meta = [period(c), place(c)].filter(Boolean).join(" · ");
  return (
    <Link href={`/caravans/${c._id}`}
      className="group flex flex-col rounded-[20px] border border-black/10 bg-white p-5 shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_14px_30px_-8px_rgba(0,0,0,0.18)]">
      <div className="aspect-[392/197] overflow-hidden rounded-md bg-brand-800">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={c.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="plus-field grid size-full place-items-center bg-brand-900 text-2xl font-bold text-white/85">{c.title}</div>
        )}
      </div>
      <h3 className="mt-6 text-center text-[2rem] font-bold leading-tight text-ink">{c.title}</h3>
      {meta && <p className="mt-1 text-center text-lg text-gold-600">{meta}</p>}
      <p className="line-clamp-3 mt-4 flex-1 text-center text-xl leading-9 text-ink/75">
        {c.description || `${c.familyCount ? `وصلت القافلة إلى ${c.familyCount.toLocaleString("ar-EG")} أسرة. ` : ""}شاهد صور وفيديوهات القافلة.`}
      </p>
      <div className="mt-5 border-t border-black/10 pt-5 text-center text-2xl text-black/40 transition group-hover:text-gold-600">
        عرض التفاصيل
      </div>
    </Link>
  );
}
