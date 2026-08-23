export default function BrandBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[var(--brand-bg)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(255,255,255,0.18),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_100%_100%,rgba(0,59,117,0.08),transparent_50%)]" />
      <div className="absolute inset-0 grid-overlay opacity-[0.35]" />
      <div className="absolute inset-0 noise-overlay opacity-[0.025]" />
      <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--gold-bright)] to-transparent opacity-80" />
    </div>
  );
}
