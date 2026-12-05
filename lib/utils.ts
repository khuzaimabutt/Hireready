export function cn(...args: (string | undefined | false | null)[]): string {
  return args.filter(Boolean).join(" ");
}

export function formatDate(d: string | Date): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function scoreColor(score: number): string {
  if (score >= 80) return "text-brand bg-brand-50 border-brand-100";
  if (score >= 60) return "text-gold-700 bg-gold-50 border-gold/40";
  return "text-rust bg-rust-50 border-rust-200";
}

export const BACKEND_WAKING_MESSAGE = "Sign-in is unavailable right now. The demo workspace works without an account.";

/** True when an auth error looks like the backend could not be reached, not a bad credential. */
export function isBackendUnreachable(e: unknown): boolean {
  const err = e as { message?: string; name?: string; status?: number } | null;
  if (!err) return false;
  const msg = String(err.message ?? "");
  if (typeof err.status === "number" && (err.status === 0 || err.status >= 500)) return true;
  if (/RetryableFetch|FetchError/i.test(String(err.name ?? ""))) return true;
  return /failed to fetch|fetch failed|networkerror|network request|load failed|timed? ?out|unavailable|bad gateway|gateway|ENOTFOUND|ECONN|upstream|paused|unexpected token|<html|<!doctype/i.test(msg);
}
