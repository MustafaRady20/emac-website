import type { Metadata } from "next";
import AboutTabs from "@/components/AboutTabs";
import ArrowButton from "@/components/ArrowButton";
import Collage from "@/components/Collage";
import PageHero from "@/components/PageHero";
import StatsBand from "@/components/StatsBand";
import { getCaravans, getStats } from "@/lib/api";
import { ABOUT_PARAGRAPHS, ORG, WHY_US } from "@/lib/content";

export const revalidate = 60; // seconds; keep equal to REVALIDATE in lib/api.ts
export const metadata: Metadata = { title: "من نحن" };

export default async function AboutPage() {
  const [stats, list] = await Promise.all([getStats(), getCaravans(1, 6)]);
  const covers = (list?.data ?? []).map((c) => c.cover).filter((c): c is string => !!c && !/^https?:/.test(c));

  return (
    <>
      <PageHero eyebrow="من نحن؟" title={ORG.name}>
        <p className="font-bold text-white">{ORG.registration}</p>
        {ABOUT_PARAGRAPHS.map((p) => <p key={p} className="mt-3">{p}</p>)}
        <div className="mt-8"><ArrowButton href="/volunteer">تطوّع معنا</ArrowButton></div>
      </PageHero>

      {stats && (
        <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-6" aria-label="أرقامنا">
          <StatsBand stats={stats} />
        </section>
      )}

      <section className="mt-16 bg-brand-900 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
          <AboutTabs />
          <Collage images={covers} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-10 rounded-[2rem] border border-black/5 bg-white p-8 shadow-[0_25px_60px_-40px_rgba(20,51,33,0.5)] md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <h2 className="text-3xl font-extrabold text-gold-500">{WHY_US.title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-9 text-ink/80">{WHY_US.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ArrowButton href="/caravans" variant="green">شاهد أثرنا</ArrowButton>
            <ArrowButton href={ORG.facebook} external variant="outline">تواصل معنا</ArrowButton>
          </div>
        </div>
      </section>
    </>
  );
}
