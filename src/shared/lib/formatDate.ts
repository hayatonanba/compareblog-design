export function formatDate(iso: string) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) {
    throw new Error('Invalid date');
  }
  return d.toLocaleDateString("ja-JP", { year: "numeric", month: "short", day: "numeric" });
}
