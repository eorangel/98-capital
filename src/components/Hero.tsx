import Logo from "@/components/Logo";
import HeroVideoBackground from "@/components/HeroVideoBackground";

export default function Hero() {
  return (
    <section className="hero-section relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-20 text-center">
      <HeroVideoBackground />

      <div className="frame-corners relative z-10 flex max-w-3xl flex-col items-center px-4 py-8">
        <Logo variant="hero" priority />

        <p className="mt-7 font-serif text-xl font-medium italic tracking-wide text-[var(--navy-brand)] sm:text-2xl">
          Discover our financial solutions
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[11px] font-bold tracking-[0.22em] uppercase">
          <a href="#services" className="hero-link">
            Asset Management
          </a>
          <span className="text-[var(--gold-bright)]">·</span>
          <a href="#services" className="hero-link">
            Financial Consulting
          </a>
        </div>

        <div className="divider-gold mt-9" />

        <h1 className="mt-8 max-w-2xl font-serif text-[2.1rem] font-semibold leading-[1.18] text-[var(--navy-brand)] sm:text-4xl lg:text-[2.75rem]">
          Institutional stewardship for the capital that fuels your business.
        </h1>
        <p className="section-body mt-5 max-w-lg">
          We partner with entrepreneurs and business owners to protect, grow, and
          strategically deploy capital — with discipline, transparency, and a vision
          built for generational strength.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="btn-primary rounded-sm px-9 py-3.5 text-[13px] font-semibold tracking-wide uppercase">
            Start a conversation
          </a>
          <a href="#about" className="btn-outline rounded-sm px-9 py-3.5 text-[13px] font-semibold uppercase">
            Our philosophy
          </a>
        </div>
      </div>

      <a
        href="#stats"
        aria-label="Scroll to learn more"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[var(--navy-brand)]/50 transition hover:text-[var(--gold-600)]"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.4em]">Scroll</span>
        <span className="block h-7 w-px bg-gradient-to-b from-[var(--gold-bright)] to-transparent" />
      </a>
    </section>
  );
}
