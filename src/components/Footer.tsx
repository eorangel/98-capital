import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-surface-elevated py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="flex flex-col items-center lg:items-start">
          <Logo variant="footer" />
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-text-muted">
            Asset Management · Financial Consulting
          </p>
        </div>
        <p className="max-w-md text-center text-sm leading-relaxed text-text-muted lg:text-left">
          This site is for informational purposes only and does not constitute
          investment advice. Past performance is not indicative of future results.
        </p>
        <p className="text-sm text-text-muted">© {new Date().getFullYear()} 98&apos; Capital</p>
      </div>
    </footer>
  );
}
