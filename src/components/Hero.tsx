import Logo from "@/components/Logo";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20 text-center">
      <div className="absolute top-[20%] left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-gold-500/8 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center">
        <Logo variant="hero" className="logo-glow" />

        <p className="mt-10 max-w-lg font-serif text-xl italic tracking-wide text-text-secondary sm:text-2xl">
          Discover our financial solutions
        </p>

        <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-lg">
          <a
            href="#services"
            className="service-pill group flex items-center justify-between rounded-sm px-8 py-4 text-left transition"
          >
            <span className="text-sm font-semibold tracking-[0.12em] text-navy-deep uppercase">
              Asset Management
            </span>
            <span className="text-gold-600 transition group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#services"
            className="service-pill group flex items-center justify-between rounded-sm px-8 py-4 text-left transition"
          >
            <span className="text-sm font-semibold tracking-[0.12em] text-navy-deep uppercase">
              Financial Consulting
            </span>
            <span className="text-gold-600 transition group-hover:translate-x-1">→</span>
          </a>
        </div>

        <div className="mt-14 h-px w-24 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

        <p className="section-label mt-10">Texas · Entrepreneurs · Long-term wealth</p>
        <h1 className="mt-5 max-w-3xl font-serif text-3xl font-medium leading-snug text-navy-deep sm:text-4xl lg:text-[2.75rem]">
          Institutional-grade stewardship for the capital that fuels your business.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
          We partner with small business owners across Texas to protect, grow, and
          strategically deploy capital — with discipline, transparency, and a vision
          built for generational strength.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="btn-primary inline-flex rounded-full px-9 py-4 text-sm font-semibold tracking-wide"
          >
            Start a conversation
          </a>
          <a
            href="#about"
            className="btn-outline inline-flex rounded-full px-9 py-4 text-sm font-semibold"
          >
            Our philosophy
          </a>
        </div>
      </div>

      <a
        href="#stats"
        aria-label="Scroll to learn more"
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-text-muted transition hover:text-gold-600"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Explore</span>
        <span className="block h-8 w-px bg-gradient-to-b from-gold-500/50 to-transparent" />
      </a>
    </section>
  );
}
