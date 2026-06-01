export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function getPriceRangeLabel(range: "₹" | "₹₹" | "₹₹₹"): string {
  const map = { "₹": "Budget", "₹₹": "Mid-range", "₹₹₹": "Luxury" };
  return map[range];
}

export function getStatusConfig(status: string): { label: string; classes: string } {
  const map: Record<string, { label: string; classes: string }> = {
    confirmed: { label: "Confirmed", classes: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
    pending:   { label: "Pending",   classes: "bg-amber-50 text-amber-700 border border-amber-200" },
    cancelled: { label: "Cancelled", classes: "bg-red-50 text-red-700 border border-red-200" },
    completed: { label: "Completed", classes: "bg-gray-100 text-gray-500 border border-gray-200" },
  };
  return map[status] ?? { label: status, classes: "bg-gray-100 text-gray-500 border border-gray-200" };
}

export function generateCalendarDays(year: number, month: number): (number | null)[] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  return days;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
}

export function getMonthName(month: number, year: number): string {
  return new Date(year, month).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}
