import type { Metadata } from "next";
import Link from "next/link";
import CaravanCard from "@/components/CaravanCard";
import PageHero from "@/components/PageHero";
import { getCaravans } from "@/lib/api";

export const revalidate = 60; // seconds; keep equal to REVALIDATE in lib/api.ts
export const metadata: Metadata = {
  title: "قوافلنا",
  description: "صور وفيديوهات القوافل الخيرية لجمعية هدى المصطفى للأعمال الخيرية.",
};

const PER_PAGE = 12;

export default async function CaravansPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: raw } = await searchParams;
  const page = Math.max(1, Math.min(1000, parseInt(raw || "1", 10) || 1));
  const list = await getCaravans(page, PER_PAGE);
  const caravans = list?.data ?? [];
  const totalPages = list?.meta.totalPages ?? 1;

  return (
    <>
      <PageHero eyebrow="من الميدان" title="قوافلنا">
        <p>كل قافلة رحلة خير إلى قرية من القرى: نصل فيها إلى الأسر بعد دراسة احتياجاتها، ونوزّع ما تحتاجه بكرامة. هنا بعض ما وثّقناه من قوافلنا.</p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-16">
        {list === null ? (
          <p className="rounded-3xl bg-white p-10 text-center text-muted">تعذر تحميل القوافل الآن، حاول مرة أخرى بعد قليل.</p>
        ) : caravans.length === 0 ? (
          <p className="rounded-3xl bg-white p-10 text-center text-muted">قريباً ننشر هنا صور وفيديوهات قوافلنا.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caravans.map((c) => <CaravanCard key={c._id} c={c} />)}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="mt-12 flex items-center justify-center gap-2" aria-label="الصفحات">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link key={p} href={p === 1 ? "/caravans" : `/caravans?page=${p}`} aria-current={p === page ? "page" : undefined}
                className={`grid size-11 place-items-center rounded-xl text-sm font-bold ${p === page ? "bg-gold-500 text-white" : "bg-white text-brand-900 hover:bg-brand-50"}`}>
                {p.toLocaleString("ar-EG")}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </>
  );
}
