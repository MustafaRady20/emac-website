import Link from "next/link";
import { mediaUrl, type CaravanSummary } from "@/lib/api";
import { fmtNum, period, place } from "@/lib/format";

export default function CaravanCard({ c }: { c: CaravanSummary }) {
  const cover = mediaUrl(c.cover);
  return (
    <Link href={`/caravans/${c._id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_20px_50px_-35px_rgba(20,51,33,0.5)] transition hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(20,51,33,0.55)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-800">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={c.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="plus-field grid size-full place-items-center text-white/80">
            <span className="text-lg font-extrabold">{c.title}</span>
          </div>
        )}
        <span className="absolute top-3 start-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-900">{period(c)}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold text-brand-900 group-hover:text-gold-600">{c.title}</h3>
        {place(c) && <p className="mt-1 text-sm text-muted">{place(c)}</p>}
        {c.description && <p className="line-clamp-3 mt-3 text-sm leading-7 text-ink/80">{c.description}</p>}
        <div className="mt-auto flex flex-wrap gap-2 pt-4 text-xs font-bold">
          {c.familyCount > 0 && <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-800">{fmtNum(c.familyCount)} أسرة</span>}
          {c.imageCount > 0 && <span className="rounded-full bg-gold-100 px-3 py-1 text-gold-600">{fmtNum(c.imageCount)} صورة</span>}
          {c.videoCount > 0 && <span className="rounded-full bg-gold-100 px-3 py-1 text-gold-600">{fmtNum(c.videoCount)} فيديو</span>}
        </div>
      </div>
    </Link>
  );
}
