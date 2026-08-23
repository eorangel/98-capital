export default function Footer() {
  return (
    <footer className="border-t border-white/8 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left lg:px-8">
        <div>
          <p className="font-serif text-xl font-semibold text-white">98&apos; Capital</p>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/35">
            Asset Management · Financial Consulting
          </p>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/40">
          This site is for informational purposes only and does not constitute investment
          advice. Past performance is not indicative of future results.
        </p>
        <p className="text-sm text-white/35">
          © {new Date().getFullYear()} 98&apos; Capital. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
