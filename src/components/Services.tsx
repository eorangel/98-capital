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
      "Institutional-quality financial infrastructure for growing businesses — without enterprise complexity.",
    points: ["Cash reserve strategy", "Owner compensation planning", "Growth-stage capital deployment"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="section-label mb-3">Services</p>
          <h2 className="section-title">What we deliver</h2>
          <p className="section-body mt-4">
            Rigorous financial analysis combined with a deep understanding of what
            it takes to run and grow a business.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service, i) => (
            <article key={service.title} className="card-elevated card-gold-accent p-7">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[var(--gold-600)]">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-[var(--navy-brand)]">
                {service.title}
              </h3>
              <p className="section-body mt-3 text-[13px]">{service.description}</p>
              <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-5">
                {service.points.map((point) => (
                  <li key={point} className="text-[12px] font-medium text-[var(--navy-brand)]">
                    <span className="mr-2 text-[var(--gold-bright)]">—</span>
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
