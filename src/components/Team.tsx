import Image from "next/image";

const team = [
  {
    name: "David Cano",
    role: "Partner · Investment Strategy",
    bio: "Master of Science in Finance from the University of Texas at San Antonio and Bachelor's degree in Finance from the University of the Incarnate Word. With over five years of experience in financial markets and financial analysis.",
    phone: "726-205-4385",
    tel: "7262054385",
    email: "j.david.cm@outlook.com",
    photo: "/team/david-cano.jpg",
  },
  {
    name: "Norberto Carmona",
    role: "Partner · Global Markets & Derivatives",
    bio: "Master of Science in Finance from Brandeis University and Bachelor's degree in Finance from La Salle University in Mexico. With over six years of experience in derivatives and global markets.",
    phone: "+52 55-5466-3358",
    tel: "+525554663358",
    email: "norberto@98capital.com",
    photo: "/team/norberto-carmona.jpeg",
  },
  {
    name: "Erick Ortiz",
    role: "Partner · Financial Consulting & Strategy",
    bio: "Bachelor's degree in Actuarial Science and Master's degree in Economics and Finance from Universidad La Salle (Mexico). Expert in company formation, financial analysis, and advisory services — helping business owners deploy capital with discipline, clarity, and long-term vision.",
    phone: "210-684-3291",
    tel: "2106843291",
    email: "erickortizrangel@gmail.com",
    photo: "/team/erick-ortiz.png",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="section-label mb-3">Leadership</p>
          <h2 className="section-title">Our partners</h2>
          <p className="section-body mt-4">
            A founding team with deep expertise in markets, global finance, and
            strategic consulting — committed to serving entrepreneurs with integrity.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <article key={member.name} className="card-elevated flex h-full flex-col p-7">
              <div className="flex flex-col items-center text-center">
                <div className="headshot-ring mb-5">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    width={88}
                    height={88}
                    className="headshot-img"
                  />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[var(--navy-brand)]">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-[10px] font-bold tracking-[0.16em] text-[var(--gold-600)] uppercase">
                  {member.role}
                </p>
              </div>

              <p className="section-body mt-5 flex-1 text-center text-[13px]">{member.bio}</p>

              <div className="mt-6 space-y-1.5 border-t border-[var(--border)] pt-5 text-center text-[13px]">
                <a
                  href={`tel:${member.tel}`}
                  className="block text-[var(--navy-brand)]/70 transition hover:text-[var(--navy-brand)]"
                >
                  {member.phone}
                </a>
                <a
                  href={`mailto:${member.email}`}
                  className="block font-semibold text-[var(--navy-brand)] transition hover:text-[var(--gold-600)]"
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
