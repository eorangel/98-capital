import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/6 bg-navy-deep/80 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="flex flex-col items-center lg:items-start">
          <Logo variant="footer" />
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/30">
            Asset Management · Financial Consulting
          </p>
        </div>
        <p className="max-w-md text-center text-sm leading-relaxed text-white/38 lg:text-left">
          This site is for informational purposes only and does not constitute
          investment advice. Past performance is not indicative of future results.
        </p>
        <p className="text-sm text-white/30">
          © {new Date().getFullYear()} 98&apos; Capital
        </p>
      </div>
    </footer>
  );
}
