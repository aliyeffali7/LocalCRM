import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const AZ_MONTHS = [
  "yan", "fev", "mar", "apr", "may", "iyn",
  "iyl", "avq", "sen", "okt", "noy", "dek",
];

const AZ_MONTHS_LONG = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr",
];

export function formatAzDate(date: Date | string, long = false): string {
  const d = new Date(date);
  const day = d.getDate();
  const month = long ? AZ_MONTHS_LONG[d.getMonth()] : AZ_MONTHS[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

export const salesStatusLabels: Record<string, string> = {
  NEW: "Yeni",
  CONTACTED: "Əlaqə saxlanıldı",
  FOLLOWED_UP: "Təkrar əlaqə",
  REPLIED: "Cavab verildi",
  MEETING_BOOKED: "Görüş planlandı",
  MEETING_DONE: "Görüş keçirildi",
  PROPOSAL_SENT: "Təklif göndərildi",
  NEGOTIATION: "Danışıqlar",
  CLOSED_WON: "Müqavilə bağlandı",
  CLOSED_LOST: "İtirildi",
  ON_HOLD: "Gözləmədə",
};

export const salesPurposeLabels: Record<string, string> = {
  INVESTMENT: "İnvestisiya",
  SELL_SUBSCRIBE: "Satış / Abunə",
  SELL_WEBSITE: "Sayt Satışı",
  PARTNERSHIP: "Ortaqlıq",
};

export const salesStatusColors: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800 border-blue-200",
  CONTACTED: "bg-purple-100 text-purple-800 border-purple-200",
  FOLLOWED_UP: "bg-indigo-100 text-indigo-800 border-indigo-200",
  REPLIED: "bg-cyan-100 text-cyan-800 border-cyan-200",
  MEETING_BOOKED: "bg-yellow-100 text-yellow-800 border-yellow-200",
  MEETING_DONE: "bg-orange-100 text-orange-800 border-orange-200",
  PROPOSAL_SENT: "bg-violet-100 text-violet-800 border-violet-200",
  NEGOTIATION: "bg-amber-100 text-amber-800 border-amber-200",
  CLOSED_WON: "bg-green-100 text-green-800 border-green-200",
  CLOSED_LOST: "bg-red-100 text-red-800 border-red-200",
  ON_HOLD: "bg-gray-100 text-gray-800 border-gray-200",
};

export const salesPurposeColors: Record<string, string> = {
  INVESTMENT: "bg-emerald-100 text-emerald-800 border-emerald-200",
  SELL_SUBSCRIBE: "bg-blue-100 text-blue-800 border-blue-200",
  SELL_WEBSITE: "bg-violet-100 text-violet-800 border-violet-200",
  PARTNERSHIP: "bg-pink-100 text-pink-800 border-pink-200",
};
