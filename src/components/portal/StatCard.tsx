type StatCardProps = {
  label: string;
  value: string;
  sub?: string;
  accent?: "positive" | "negative" | "neutral";
};

export default function StatCard({ label, value, sub, accent = "neutral" }: StatCardProps) {
  const accentClass =
    accent === "positive"
      ? "text-emerald-700"
      : accent === "negative"
        ? "text-red-700"
        : "text-[var(--navy-brand)]";

  return (
    <div className="card-elevated card-gold-accent p-5">
      <p className="section-label mb-2">{label}</p>
      <p className={`stat-value text-3xl ${accentClass}`}>{value}</p>
      {sub && <p className="stat-label mt-1">{sub}</p>}
    </div>
  );
}
