import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scoreTone(score = 0) {
  if (score >= 80) return "text-emerald-700 bg-emerald-50";
  if (score >= 60) return "text-amber-700 bg-amber-50";
  return "text-rose-700 bg-rose-50";
}

export function formatRelativeDate(dateString: string) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short"
  }).format(date);
}

export function dedupeKey(job: Pick<import("./types").Job, "title" | "company" | "applyUrl">) {
  return `${job.company}::${job.title}::${job.applyUrl}`.toLowerCase();
}
