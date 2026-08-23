export default function About() {
  return (
    <section id="about" className="section-surface border-t border-[var(--border)] py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="section-label mb-3">About us</p>
            <h2 className="section-title">
              Built for entrepreneurs who demand more from their capital.
            </h2>
            <p className="section-body mt-5">
              98&apos; Capital was founded by three finance professionals who saw a gap:
              business owners often lack access to the same caliber of asset management
              and strategic counsel available to large institutions.
            </p>
            <p className="section-body mt-4">
              We help entrepreneurs steward their capital with clarity, data, and a
              long-term mindset — with ambitions to grow assets under management across
              the region and beyond.
            </p>
          </div>

          <div className="space-y-5">
            <div className="card-elevated card-gold-accent p-7">
              <p className="section-label mb-3">Mission</p>
              <p className="font-serif text-lg leading-relaxed text-[var(--navy-brand)]">
                Deliver accessible, transparent, and data-driven asset management that
                helps clients build lasting financial strength through disciplined
                investing, innovative strategies, and personalized service.
              </p>
            </div>
            <div className="card-elevated p-7">
              <p className="section-label mb-3">Vision</p>
              <p className="section-body text-[14px]">
                Become a leading financial firm connecting investors and businesses
                across the U.S. and Mexico — redefining wealth management through
                technology, integrity, and cross-market opportunity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
