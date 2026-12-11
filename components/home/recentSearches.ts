export type RecentSearch = {
  area: string;
  checkIn: string;
  checkOut: string;
  guests: number;
};

const KEY = "seezenji:recent-searches";
const LIMIT = 4;

export function readRecent(): RecentSearch[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(data) ? data.slice(0, LIMIT) : [];
  } catch {
    return [];
  }
}

/** Newest first, one entry per area. */
export function saveRecent(search: RecentSearch) {
  if (!search.area && !search.checkIn && !search.guests) return;
  try {
    const others = readRecent().filter((item) => item.area !== search.area);
    localStorage.setItem(KEY, JSON.stringify([search, ...others].slice(0, LIMIT)));
  } catch {
    // Storage can be unavailable (private mode, blocked). Search still works.
  }
}

const parse = (iso: string) => new Date(`${iso}T00:00:00`);
const month = (date: Date) => date.toLocaleDateString("en-US", { month: "short" });

/** "Jan 1 - 5 2027", "Jan 30 - Feb 2 2027" */
export function formatRange(checkIn: string, checkOut: string) {
  if (!checkIn) return "";
  const from = parse(checkIn);
  const start = `${month(from)} ${from.getDate()}`;
  if (!checkOut) return `${start} ${from.getFullYear()}`;

  const to = parse(checkOut);
  if (from.getFullYear() !== to.getFullYear()) {
    return `${start} ${from.getFullYear()} - ${month(to)} ${to.getDate()} ${to.getFullYear()}`;
  }
  const end = from.getMonth() === to.getMonth() ? `${to.getDate()}` : `${month(to)} ${to.getDate()}`;
  return `${start} - ${end} ${to.getFullYear()}`;
}
