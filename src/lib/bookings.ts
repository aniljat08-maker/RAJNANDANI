const KEY = "rni-bookings";
export type Saved = { ref: string; vehicle: string; pickup: string; drop: string; date: string; createdAt: number };

export const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

export const newRef = () =>
  `LOG-${today().replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0")}`;

export function loadBookings(): Saved[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch { return []; }
}

export function saveBooking(b: Saved) {
  try { localStorage.setItem(KEY, JSON.stringify([b, ...loadBookings()].slice(0, 20))); return true; }
  catch { return false; }
}
