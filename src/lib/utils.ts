import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Premium card style used site-wide (process preview, services, team, etc.) */
export const cardClasses =
  "rounded-2xl border border-dehy-green/10 bg-white shadow-[0_1px_2px_rgba(26,77,46,0.06)] transition-shadow hover:shadow-[0_8px_30px_rgba(26,77,46,0.08)]";
