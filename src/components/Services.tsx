const services = [
  {
    title: "Asset Management",
    description:
      "Disciplined portfolio construction and ongoing stewardship designed to preserve capital, manage risk, and compound wealth over market cycles.",
    points: ["Custom allocation models", "Risk-adjusted returns", "Quarterly performance reviews"],
  },
  {
    title: "Financial Consulting",
    description:
      "Strategic guidance for business owners balancing operational growth, liquidity needs, and personal wealth objectives.",
    points: ["Capital structure advisory", "Tax-aware planning", "Exit & succession readiness"],
  },
  {
    title: "Entrepreneur Advisory",
    description:
      "Purpose-built for Texas small business owners who need institutional-quality financial infrastructure without enterprise complexity.",
    points: ["Cash reserve strategy", "Owner compensation planning", "Growth-stage capital deployment"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-label mb-4">Services</p>
          <h2 className="font-serif text-4xl font-semibold text-navy-deep sm:text-5xl">
            Institutional capability. Entrepreneur focus.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-secondary">
            We combine rigorous financial analysis with a deep understanding of
            what it takes to run and grow a business in Texas — and beyond.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {services.map((service, i) => (
            <article key={service.title} className="card-glass group rounded-2xl p-8 transition">
              <span className="font-serif text-5xl font-light text-gold-500/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-navy-deep">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-6">
                {service.points.map((point) => (
                  <li key={point} className="text-sm font-medium text-gold-600">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
