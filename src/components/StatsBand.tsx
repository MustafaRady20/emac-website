import type { ReactNode } from "react";
import CountUp from "./CountUp";
import type { Stats } from "@/lib/api";

const ITEMS: { key: keyof Stats; label: string; icon: ReactNode }[] = [
  {
    key: "caravans", label: "قافلة خيرية",
    icon: <path d="M3 16V7h11v9M14 10h4l3 3v3h-7M7.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />,
  },
  {
    key: "beneficiaries", label: "أسرة مستفيدة",
    icon: <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5" />,
  },
  {
    key: "volunteers", label: "متطوع ومتطوعة",
    icon: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  },
];

/** The three headline numbers from the API (hidden when the API is unreachable). */
export default function StatsBand({ stats }: { stats: Stats | null }) {
  if (!stats) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {ITEMS.map((it) => (
        <div key={it.key}
          className="flex items-center gap-4 rounded-3xl border border-black/5 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(20,51,33,0.45)]">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-100 text-gold-600">
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {it.icon}
            </svg>
          </span>
          <div>
            <p className="text-3xl font-extrabold text-brand-900"><CountUp value={stats[it.key]} /></p>
            <p className="mt-1 text-sm font-bold text-muted">{it.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
