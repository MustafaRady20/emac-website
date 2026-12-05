/** Reads the public endpoints of the emac API. Every call fails soft so a page still renders. */

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1").replace(/\/+$/, "");
const SERVER_API_URL = (process.env.API_INTERNAL_URL || API_URL).replace(/\/+$/, "");

/** Seconds a fetched page is reused before the next request refreshes it. */
export const REVALIDATE = 60;

export type MediaKind = "image" | "video" | "embed";

export interface PublicMedia {
  _id: string;
  kind: MediaKind;
  caption: string;
  mimeType?: string;
  src?: string; // relative to the API base, for uploaded files
  provider?: "youtube" | "facebook";
  url?: string;
  embedUrl?: string;
  thumbnail?: string | null;
}

export interface CaravanSummary {
  _id: string;
  title: string;
  description: string;
  governorate: string;
  location: string;
  month: number;
  year: number;
  startDate: string | null;
  endDate: string | null;
  publishedAt: string | null;
  familyCount: number;
  cover: string | null;
  imageCount: number;
  videoCount: number;
}

export interface CaravanDetail extends CaravanSummary {
  media: PublicMedia[];
}

export interface Stats {
  caravans: number;
  beneficiaries: number;
  volunteers: number;
}

export interface Paged<T> {
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

/** Absolute URL of a media file / cover: API paths get the API base, outside links stay as they are. */
export function mediaUrl(src: string | null | undefined): string | null {
  if (!src) return null;
  return /^https?:\/\//.test(src) ? src : `${API_URL}${src}`;
}

async function get<T>(path: string): Promise<{ data: T; meta?: any } | null> {
  try {
    const res = await fetch(`${SERVER_API_URL}${path}`, {
      next: { revalidate: REVALIDATE },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getStats(): Promise<Stats | null> {
  return (await get<Stats>("/public/stats"))?.data ?? null;
}

export async function getCaravans(page = 1, limit = 12): Promise<Paged<CaravanSummary> | null> {
  const r = await get<CaravanSummary[]>(`/public/caravans?page=${page}&limit=${limit}`);
  return r ? { data: r.data, meta: r.meta } : null;
}

export async function getCaravan(id: string): Promise<CaravanDetail | null> {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  return (await get<CaravanDetail>(`/public/caravans/${id}`))?.data ?? null;
}
