export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28">
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="absolute -right-32 top-20 h-[520px] w-[520px] rounded-full bg-gold-500/8 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 lg:flex-row lg:items-end lg:px-8 lg:pb-32">
        <div className="flex-1">
          <p className="section-label mb-6">Texas · Asset Management · Financial Consulting</p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Wealth built with{" "}
            <span className="gold-gradient-text">discipline</span>, clarity, and long-term vision.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/65">
            We partner with entrepreneurs and small business owners across Texas to
            protect, grow, and strategically deploy capital — with institutional rigor
            and the personal attention your goals deserve.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-gold-500 px-8 py-4 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
            >
              Start a conversation
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white/90 transition hover:border-white/30 hover:bg-white/5"
            >
              Our services
            </a>
          </div>
        </div>

        <div className="w-full max-w-md lg:max-w-sm">
          <div className="card-glass rounded-2xl p-8">
            <p className="section-label mb-4">What we do</p>
            <ul className="space-y-5">
              {[
                "Portfolio management tailored to business owners",
                "Cash flow optimization & capital allocation",
                "Cross-border strategy — U.S. & Mexico",
                "Transparent reporting & fiduciary discipline",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-white/35">
            San Antonio · Texas · Expanding nationally
          </p>
        </div>
      </div>
    </section>
  );
}
