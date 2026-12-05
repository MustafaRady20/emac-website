import type { ReactNode } from "react";

/** Centered gold heading with the gold underline, as in "فاعليات هذا الشهر". */
export default function SectionTitle({ children, as: Tag = "h2" }: { children: ReactNode; as?: "h1" | "h2" }) {
  return <Tag className="section-title">{children}</Tag>;
}
