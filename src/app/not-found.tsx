import ArrowButton from "@/components/ArrowButton";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-6 py-28 text-center">
      <p className="text-7xl font-extrabold text-gold-500">٤٠٤</p>
      <h1 className="mt-4 text-2xl font-extrabold text-brand-900">الصفحة غير موجودة</h1>
      <p className="mt-3 text-muted">ربما تم نقلها أو لم تعد منشورة.</p>
      <div className="mt-8 flex justify-center"><ArrowButton href="/" variant="green">الصفحة الرئيسية</ArrowButton></div>
    </section>
  );
}
