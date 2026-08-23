export default function About() {
  return (
    <section id="about" className="py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-label mb-4">About us</p>
            <h2 className="font-serif text-4xl font-semibold leading-tight text-navy-deep sm:text-5xl">
              Building a leading asset management firm — one relationship at a time.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              98&apos; Capital was founded by three finance professionals who saw a gap:
              small business owners in Texas often lack access to the same caliber of
              asset management and strategic counsel available to large institutions.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">
              We are starting where our expertise runs deepest — helping entrepreneurs
              steward their capital with clarity, data, and a long-term mindset — with
              ambitions to grow assets under management across the region and, eventually,
              nationwide.
            </p>
          </div>

          <div className="space-y-6">
            <div className="card-glass rounded-2xl p-8">
              <p className="section-label mb-3">Mission</p>
              <p className="font-serif text-xl leading-relaxed text-navy-deep">
                Deliver accessible, transparent, and data-driven asset management that
                helps clients build lasting financial strength through disciplined
                investing, innovative strategies, and personalized service.
              </p>
            </div>
            <div className="card-glass rounded-2xl p-8">
              <p className="section-label mb-3">Vision</p>
              <p className="leading-relaxed text-text-secondary">
                Become a leading financial firm connecting investors and businesses
                across the U.S. and Mexico — redefining wealth management through
                technology, integrity, and cross-market opportunity. As we scale, we
                will evolve into a full-service partner for corporate financial planning,
                investment advisory, and tailored solutions for high-net-worth individuals
                and family offices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
