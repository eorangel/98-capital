const stats = [
  { value: "15+", label: "Combined years in markets & finance" },
  { value: "TX", label: "Headquartered — serving Texas entrepreneurs" },
  { value: "2", label: "Markets connected — U.S. & Mexico" },
  { value: "100%", label: "Commitment to transparency & fiduciary duty" },
];

export default function Stats() {
  return (
    <section className="border-y border-white/8 bg-navy-900/50 py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center lg:text-left">
            <p className="font-serif text-4xl font-semibold gold-gradient-text">{stat.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/50">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
