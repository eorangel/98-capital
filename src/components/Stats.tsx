const stats = [
  { value: "15+", label: "Combined years in markets & finance" },
  { value: "U.S.", label: "Primary market with cross-border reach" },
  { value: "2", label: "Markets connected — U.S. & Mexico" },
  { value: "100%", label: "Commitment to transparency & fiduciary duty" },
];

export default function Stats() {
  return (
    <section id="stats" className="border-y border-[var(--border)] py-16">
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-x-8 gap-y-10 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-serif text-3xl font-semibold gold-gradient-text lg:text-4xl">
              {stat.value}
            </p>
            <p className="mx-auto mt-2 max-w-[10rem] text-[12px] leading-relaxed text-white/55">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
