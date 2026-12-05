export const MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

export const fmtNum = (n: number) => Number(n || 0).toLocaleString("ar-EG");

export const period = (c: { month: number; year: number }) =>
  `${MONTHS_AR[c.month - 1] ?? c.month} ${c.year.toLocaleString("ar-EG", { useGrouping: false })}`;

export const place = (c: { governorate?: string; location?: string }) =>
  [c.location, c.governorate].filter(Boolean).join("، ");
