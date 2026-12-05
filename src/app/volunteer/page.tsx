import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import VolunteerForm from "@/components/VolunteerForm";
import { JOIN_US } from "@/lib/content";

export const metadata: Metadata = {
  title: "تطوّع معنا",
  description: "سجّل كمتطوع مع جمعية هدى المصطفى للأعمال الخيرية وشارك في القوافل والتوزيع والإعمار.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHero title={JOIN_US.title} image="/design/volunteer-banner.jpg">
        <p>{JOIN_US.body}</p>
      </PageHero>
      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="mb-10 text-center"><h2 className="section-title">طلب التطوع</h2></div>
        <p className="mb-8 text-center text-xl text-muted">املأ البيانات التالية، وسيراجع فريق المتطوعين طلبك ويتواصل معك. الحقول المميزة بـ <span className="text-gold-600">*</span> مطلوبة.</p>
        <VolunteerForm />
      </section>
    </>
  );
}
