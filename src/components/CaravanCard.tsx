import Link from "next/link";
import { mediaUrl, type CaravanSummary } from "@/lib/api";
import { fmtNum, period, place } from "@/lib/format";

const Truck = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 16V7h11v9M14 10h4l3 3v3h-7M7.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
  </svg>
);
const Pin = () => (
  <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" />
  </svg>
);

/** Card of a published caravan: photo with date and media badges, title, place, text and "عرض التفاصيل". */
export default function CaravanCard({ c }: { c: CaravanSummary }) {
  const cover = mediaUrl(c.cover);
  const where = place(c);
  const badges = [
    c.imageCount ? `${fmtNum(c.imageCount)} صورة` : "",
    c.videoCount ? `${fmtNum(c.videoCount)} فيديو` : "",
  ].filter(Boolean);

  return (
    <Link href={`/caravans/${c._id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_22px_40px_-14px_rgba(15,36,22,0.3)]">
      <div className="relative aspect-[392/220] overflow-hidden bg-brand-900">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={c.title} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className="bg-brand-glow relative grid size-full place-items-center">
            <div className="plus-field absolute inset-0 opacity-25" aria-hidden="true" />
            <Truck className="relative size-20 text-gold-400/80" />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" aria-hidden="true" />
        <span className="absolute top-4 right-4 rounded-full bg-gold-500 px-4 py-1 text-base font-bold text-white shadow">{period(c)}</span>
        {badges.length > 0 && (
          <span className="absolute bottom-3 left-4 rounded-full bg-black/45 px-3 py-0.5 text-sm text-white backdrop-blur">{badges.join(" · ")}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[1.9rem] font-bold leading-tight text-brand-900 transition group-hover:text-gold-600">{c.title}</h3>
        {where && <p className="mt-1 flex items-center gap-1.5 text-lg text-muted"><Pin />{where}</p>}
        <p className="line-clamp-3 mt-3 flex-1 text-xl leading-9 text-ink/70">
          {c.description || "شاهد صور وفيديوهات القافلة، وتعرّف على الأسر التي وصل إليها الخير."}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
          {c.familyCount > 0 ? (
            <span className="text-lg text-brand-800"><b className="text-2xl">{fmtNum(c.familyCount)}</b> أسرة مستفيدة</span>
          ) : <span />}
          <span className="inline-flex items-center gap-1.5 text-xl font-bold text-gold-600">
            التفاصيل
            <svg viewBox="0 0 20 20" className="size-5 transition group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
