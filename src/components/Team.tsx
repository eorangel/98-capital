import Image from "next/image";

const team = [
  {
    name: "David Cano",
    role: "Partner · Investment Strategy",
    bio: "Master of Science in Finance from the University of Texas at San Antonio and Bachelor's degree in Finance from the University of the Incarnate Word. With over five years of experience in financial markets and financial analysis.",
    phone: "726-205-4385",
    email: "j.david.cm@outlook.com",
    photo: "/team/david-cano.jpg",
  },
  {
    name: "Norberto Carmona",
    role: "Partner · Global Markets & Derivatives",
    bio: "Master of Science in Finance from Brandeis University and Bachelor's degree in Finance from La Salle University in Mexico. With over six years of experience in derivatives and global markets.",
    phone: "+52 55-5466-3358",
    email: "norberto@98capital.com",
    photo: "/team/norberto-carmona.jpeg",
  },
  {
    name: "Erick Ortiz",
    role: "Partner · Financial Consulting & Strategy",
    bio: "Bachelor's degree in Actuarial Science and Master's degree in Economics and Finance from Universidad La Salle (Mexico). Expert in company formation, financial analysis, and advisory services — helping business owners deploy capital with discipline, clarity, and long-term vision across Texas and beyond.",
    phone: "Texas, USA",
    email: "erickortizrangel@gmail.com",
    photo: null,
  },
];

export default function Team() {
  return (
    <section id="team" className="section-surface border-t border-[var(--border)] py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label mb-4">Leadership</p>
          <h2 className="font-serif text-4xl font-semibold text-white sm:text-5xl">
            Three partners. One standard of excellence.
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Our founding team blends markets expertise, global finance, and
            strategic consulting — united by a commitment to serve Texas
            entrepreneurs with integrity.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {team.map((member) => (
            <article key={member.name} className="card-glass flex flex-col overflow-hidden rounded-2xl transition">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-deep">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="team-photo"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-deep to-navy-brand">
                    <span className="font-serif text-5xl font-semibold text-gold-400/80">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-deep to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-serif text-2xl font-semibold text-white">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-gold-400">{member.role}</p>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-white/68">{member.bio}</p>
                <div className="mt-8 space-y-2 border-t border-[var(--border)] pt-6 text-sm">
                  <p className="text-white/55">{member.phone}</p>
                  <a
                    href={`mailto:${member.email}`}
                    className="block font-medium text-gold-400 transition hover:text-gold-300"
                  >
                    {member.email}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
