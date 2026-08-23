import Logo from "@/components/Logo";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <Logo variant="hero" className="logo-glow" priority />

        <p className="mt-8 font-serif text-lg italic tracking-wide text-white/80 sm:text-xl">
          Discover our financial solutions
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 text-[11px] font-semibold tracking-[0.2em] text-white/70 uppercase">
          <a href="#services" className="hero-link">
            Asset Management
          </a>
          <span className="text-gold-500/50">·</span>
          <a href="#services" className="hero-link">
            Financial Consulting
          </a>
        </div>

        <div className="divider-gold mt-10" />

        <h1 className="mt-8 font-serif text-[2rem] font-medium leading-[1.2] text-white sm:text-4xl lg:text-[2.65rem]">
          Institutional stewardship for the capital that fuels your business.
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
          We partner with entrepreneurs and business owners to protect, grow, and
          strategically deploy capital — with discipline, transparency, and a vision
          built for generational strength.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="btn-primary rounded-full px-8 py-3.5 text-[13px] font-semibold tracking-wide">
            Start a conversation
          </a>
          <a href="#about" className="btn-outline rounded-full px-8 py-3.5 text-[13px] font-semibold">
            Our philosophy
          </a>
        </div>
      </div>

      <a
        href="#stats"
        aria-label="Scroll to learn more"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/35 transition hover:text-gold-400/70"
      >
        <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
        <span className="block h-6 w-px bg-gradient-to-b from-gold-500/40 to-transparent" />
      </a>
    </section>
  );
}
