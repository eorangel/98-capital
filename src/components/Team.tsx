const team = [
  {
    name: "David Cano",
    role: "Partner · Investment Strategy",
    bio: "Master of Science in Finance from the University of Texas at San Antonio and Bachelor's degree in Finance from the University of the Incarnate Word. Over five years of experience in financial markets, equity analysis, and portfolio construction for growth-oriented clients.",
    phone: "726-205-4385",
    email: "j.david.cm@outlook.com",
  },
  {
    name: "Norberto Carmona",
    role: "Partner · Global Markets & Derivatives",
    bio: "Master of Science in Finance from Brandeis University and Bachelor's degree in Finance from La Salle University (Mexico). Over six years of experience in derivatives, global markets, and cross-border investment structures connecting U.S. and Mexican capital flows.",
    phone: "+52 55-5466-3358",
    email: "norberto@98capital.com",
  },
  {
    name: "Erick Ortiz",
    role: "Partner · Technology & Financial Operations",
    bio: "Specialist in financial technology, FP&A infrastructure, and operational scaling for growing businesses. Leads the firm's digital platforms, reporting systems, and client-facing financial tools — translating complex data into actionable decisions for entrepreneurs. Experienced in building institutional-grade financial systems and driving strategic planning for business owners across Texas.",
    phone: "Texas, USA",
    email: "erickortizrangel@gmail.com",
  },
];

export default function Team() {
  return (
    <section id="team" className="section-surface border-t border-[var(--border)] py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label mb-4">Leadership</p>
          <h2 className="font-serif text-4xl font-semibold text-navy-deep sm:text-5xl">
            Three partners. One standard of excellence.
          </h2>
          <p className="mt-5 text-lg text-text-secondary">
            Our founding team blends markets expertise, global finance, and
            technology-driven operations — united by a commitment to serve Texas
            entrepreneurs with integrity.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {team.map((member) => (
            <article key={member.name} className="card-glass flex flex-col rounded-2xl p-8 transition">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10 font-serif text-xl font-semibold text-gold-600">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-navy-deep">{member.name}</h3>
              <p className="mt-1 text-sm font-medium text-gold-600">{member.role}</p>
              <p className="mt-5 flex-1 text-sm leading-relaxed text-text-secondary">
                {member.bio}
              </p>
              <div className="mt-8 space-y-2 border-t border-[var(--border)] pt-6 text-sm">
                <p className="text-text-muted">{member.phone}</p>
                <a
                  href={`mailto:${member.email}`}
                  className="block font-medium text-navy-700 transition hover:text-gold-600"
                >
                  {member.email}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
