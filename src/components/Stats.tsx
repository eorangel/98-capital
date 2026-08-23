const stats = [
  { value: "15+", label: "Combined years in markets & finance" },
  { value: "TX", label: "Headquartered — serving Texas entrepreneurs" },
  { value: "2", label: "Markets connected — U.S. & Mexico" },
  { value: "100%", label: "Commitment to transparency & fiduciary duty" },
];

export default function Stats() {
  return (
    <section id="stats" className="section-surface border-y border-[var(--border)] py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="relative text-center lg:text-left">
            <div className="mx-auto mb-4 h-px w-8 bg-gold-500/50 lg:mx-0" />
            <p className="font-serif text-4xl font-semibold gold-gradient-text lg:text-5xl">
              {stat.value}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
