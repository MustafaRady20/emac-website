"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { API_URL } from "@/lib/api";
import { AVAILABILITY, GOVERNORATES, TSHIRT_SIZES, WORK_AREAS } from "@/lib/content";
import ArrowButton from "./ArrowButton";

/** Same fields as the volunteer form of the management system, minus the staff-only ones. */
const EMPTY = {
  name: "", age: "", phone: "", nationalId: "", governorate: "", address: "", tshirtSize: "",
  occupation: "", preferredActivity: "", availability: "", skills: "",
  priorExpDescription: "", priorExpLocation: "", website: "",
};
type Form = typeof EMPTY;
type Errors = Partial<Record<keyof Form, string>>;

const toWestern = (s: string) => s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\s-]/g, "");

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().split(/\s+/).length < 2) e.name = "اكتب الاسم ثنائياً على الأقل";
  if (!/^01[0125]\d{8}$/.test(toWestern(f.phone))) e.phone = "رقم موبايل مصري من 11 رقماً يبدأ بـ 01";
  if (f.nationalId && !/^[23]\d{13}$/.test(toWestern(f.nationalId))) e.nationalId = "الرقم القومي 14 رقماً";
  if (!f.governorate) e.governorate = "اختر المحافظة";
  if (f.age) {
    const n = Number(toWestern(f.age));
    if (!Number.isInteger(n) || n < 14 || n > 90) e.age = "السن من 14 إلى 90 سنة";
  }
  return e;
}

function payload(f: Form) {
  const opt = (v: string) => (v.trim() ? v.trim() : undefined);
  const skills = f.skills.split(/[,،]/).map((s) => s.trim()).filter(Boolean);
  const body: Record<string, unknown> = {
    name: f.name.trim().replace(/\s+/g, " "),
    phone: toWestern(f.phone),
    governorate: f.governorate,
    age: f.age ? Number(toWestern(f.age)) : undefined,
    nationalId: f.nationalId ? toWestern(f.nationalId) : undefined,
    address: opt(f.address),
    tshirtSize: opt(f.tshirtSize),
    occupation: opt(f.occupation),
    preferredActivity: opt(f.preferredActivity),
    availability: opt(f.availability),
    skills: skills.length ? skills : undefined,
    priorVolunteeringExperience: f.priorExpDescription.trim()
      ? { description: f.priorExpDescription.trim(), ...(f.priorExpLocation.trim() && { location: f.priorExpLocation.trim() }) }
      : undefined,
    website: opt(f.website),
  };
  Object.keys(body).forEach((k) => body[k] === undefined && delete body[k]);
  return body;
}

const inputCls = (err?: string) =>
  `w-full rounded-2xl border bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-black/30 focus:border-brand-600 focus:ring-4 focus:ring-brand-600/10 ${err ? "border-red-400" : "border-black/10"}`;

function Field({ label, required, error, hint, children }: { label: string; required?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-brand-900">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      {children}
      {error ? <span className="mt-1 block text-xs font-bold text-red-600">{error}</span>
        : hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-3xl border border-black/5 bg-white p-6 shadow-[0_20px_50px_-40px_rgba(20,51,33,0.5)] md:p-8">
      <legend className="sr-only">{title}</legend>
      <p className="mb-6 flex items-center gap-3 text-lg font-extrabold text-brand-900">
        <span className="h-6 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />{title}
      </p>
      <div className="grid gap-5 md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function VolunteerForm() {
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setState("sending"); setServerError("");
    try {
      const res = await fetch(`${API_URL}/public/volunteer-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload(f)),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) throw new Error("أرسلت طلبات كثيرة، حاول مرة أخرى بعد قليل");
      if (!res.ok) {
        const details = Array.isArray(data.errors) ? data.errors.filter((m: string) => /[؀-ۿ]/.test(m)) : [];
        throw new Error(details.length ? details.join("، ") : "تعذر إرسال الطلب، راجع البيانات وحاول مرة أخرى");
      }
      setState("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setServerError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : "تعذر الاتصال بالخادم، تأكد من الإنترنت وحاول مرة أخرى");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="animate-rise rounded-3xl bg-white p-10 text-center shadow-[0_20px_50px_-35px_rgba(20,51,33,0.5)]">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-100 text-brand-800">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-brand-900">شكراً لك، وصلنا طلبك!</h2>
        <p className="mx-auto mt-3 max-w-md leading-8 text-muted">طلبك الآن قيد المراجعة، وسيتواصل معك فريق المتطوعين على رقم الموبايل الذي كتبته في أقرب وقت.</p>
        <div className="mt-8 flex justify-center"><ArrowButton href="/caravans" variant="green">شاهد قوافلنا</ArrowButton></div>
      </div>
    );
  }

  const inv = (k: keyof Form) => ({ "aria-invalid": errors[k] ? true : undefined, className: inputCls(errors[k]) });

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <Group title="البيانات الشخصية">
        <Field label="الاسم بالكامل" required error={errors.name}>
          <input {...inv("name")} value={f.name} onChange={set("name")} placeholder="الاسم الثلاثي" autoComplete="name" maxLength={150} />
        </Field>
        <Field label="رقم الموبايل" required error={errors.phone}>
          <input {...inv("phone")} value={f.phone} onChange={set("phone")} placeholder="01xxxxxxxxx" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={14} />
        </Field>
        <Field label="المحافظة" required error={errors.governorate}>
          <select {...inv("governorate")} value={f.governorate} onChange={set("governorate")}>
            <option value="">اختر المحافظة…</option>
            {GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </Field>
        <Field label="السن" error={errors.age}>
          <input {...inv("age")} value={f.age} onChange={set("age")} placeholder="25" inputMode="numeric" maxLength={2} />
        </Field>
        <Field label="العنوان">
          <input className={inputCls()} value={f.address} onChange={set("address")} placeholder="القرية / المركز" maxLength={300} />
        </Field>
        <Field label="الرقم القومي" error={errors.nationalId} hint="اختياري — يساعدنا على تسجيلك بدقة">
          <input {...inv("nationalId")} value={f.nationalId} onChange={set("nationalId")} placeholder="14 رقماً" inputMode="numeric" dir="ltr" maxLength={14} />
        </Field>
        <Field label="مقاس التيشيرت">
          <select className={inputCls()} value={f.tshirtSize} onChange={set("tshirtSize")}>
            <option value="">—</option>
            {TSHIRT_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
      </Group>

      <Group title="الملف التطوعي">
        <Field label="المهنة">
          <input className={inputCls()} value={f.occupation} onChange={set("occupation")} placeholder="مهندس، طبيب، طالب…" maxLength={100} />
        </Field>
        <Field label="الوقت المتاح للتطوع">
          <select className={inputCls()} value={f.availability} onChange={set("availability")}>
            <option value="">اختر…</option>
            {AVAILABILITY.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>
        </Field>
        <div className="md:col-span-2">
          <Field label="المجال الذي تحب أن تتطوع فيه">
            <select className={inputCls()} value={f.preferredActivity} onChange={set("preferredActivity")}>
              <option value="">اختر مجال العمل…</option>
              {WORK_AREAS.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="المهارات والحِرف" hint="افصل بين المهارات بفاصلة، مثل: إسعافات أولية، قيادة، تصوير">
            <input className={inputCls()} value={f.skills} onChange={set("skills")} placeholder="إسعافات أولية، قيادة، تصوير…" />
          </Field>
        </div>
      </Group>

      <Group title="خبرة تطوعية سابقة (اختياري)">
        <Field label="ماذا كنت تفعل؟">
          <input className={inputCls()} value={f.priorExpDescription} onChange={set("priorExpDescription")} placeholder="توزيع مساعدات غذائية" />
        </Field>
        <Field label="أين؟ (المكان / الجهة)">
          <input className={inputCls()} value={f.priorExpLocation} onChange={set("priorExpLocation")} placeholder="الفيوم · جمعية …" />
        </Field>
      </Group>

      {/* Honeypot for bots: hidden from people and screen readers */}
      <div className="absolute -start-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label>الموقع<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label>
      </div>

      {serverError && (
        <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-700">{serverError}</p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"}
          className="inline-flex items-center gap-3 rounded-2xl bg-gold-500 py-3 ps-6 pe-3 text-base font-bold text-white shadow-lg shadow-gold-500/25 transition hover:bg-gold-600 disabled:opacity-60">
          {state === "sending" ? "جارٍ الإرسال…" : "أرسل طلب التطوع"}
          <span className="grid size-8 place-items-center rounded-full border border-white/40">
            <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </button>
        <p className="text-xs text-muted">بياناتك تصل لفريق الجمعية فقط ولا تُنشر.</p>
      </div>
    </form>
  );
}
