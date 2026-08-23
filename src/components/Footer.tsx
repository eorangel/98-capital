import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--brand-bg-deep)_40%,var(--brand-bg))] py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="flex flex-col items-center lg:items-start">
          <Logo variant="footer" />
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--navy-brand)]/60">
            Asset Management · Financial Consulting
          </p>
        </div>
        <p className="max-w-sm text-center text-[12px] leading-relaxed text-[var(--navy-brand)]/65 lg:text-left">
          For informational purposes only. Not investment advice. Past performance
          does not guarantee future results.
        </p>
        <p className="text-[12px] font-medium text-[var(--navy-brand)]/55">
          © {new Date().getFullYear()} 98&apos; Capital
        </p>
      </div>
    </footer>
  );
}
