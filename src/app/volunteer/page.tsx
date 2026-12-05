import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import VolunteerForm from "@/components/VolunteerForm";

export const metadata: Metadata = {
  title: "تطوّع معنا",
  description: "سجّل كمتطوع مع جمعية هدى المصطفى للأعمال الخيرية وشارك في القوافل والتوزيع والإعمار.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHero eyebrow="انضم إلينا" title="تطوّع معنا">
        <p>املأ البيانات التالية، وسيراجع فريق المتطوعين طلبك ويتواصل معك. الحقول المميزة بـ <span className="text-gold-400">*</span> مطلوبة.</p>
      </PageHero>
      <section className="mx-auto max-w-4xl px-6 py-14">
        <VolunteerForm />
      </section>
    </>
  );
}
