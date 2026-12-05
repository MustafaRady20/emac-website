import type { ReactNode } from "react";
import CountUp from "./CountUp";
import type { Stats } from "@/lib/api";

const ITEMS: { key: keyof Stats; label: string; icon: ReactNode }[] = [
  { key: "caravans", label: "قافلة", icon: <path d="M3 16V7h11v9M14 10h4l3 3v3h-7M7.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" /> },
  { key: "beneficiaries", label: "أسرة مستفيدة", icon: <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5" /> },
  { key: "volunteers", label: "متطوع", icon: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /> },
];

/** The three totals, laid out like the design's row of tabs under the hero text (the first one underlined in gold). */
export default function StatsBand({ stats }: { stats: Stats | null }) {
  if (!stats) return null;
  return (
    <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
      {ITEMS.map((it, i) => (
        <div key={it.key} className={`flex items-center gap-2 pb-2 ${i === 0 ? "border-b-[3px] border-gold-500 text-gold-500" : "text-ink"}`}>
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {it.icon}
          </svg>
          <span className="text-[2rem] font-bold leading-none"><CountUp value={stats[it.key]} /></span>
          <span className="text-[1.75rem] leading-none">{it.label}</span>
        </div>
      ))}
    </div>
  );
}
