export default function BrandBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-surface-base" />

      {/* Soft warmth — boutique wealth feel */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_70%_at_50%_-10%,rgba(255,255,255,0.95),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_20%,rgba(201,169,98,0.06),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_80%,rgba(10,27,51,0.03),transparent_50%)]" />

      <div className="absolute inset-0 grid-overlay opacity-[0.35]" />
      <div className="absolute inset-0 noise-overlay opacity-[0.025]" />

      {/* Top accent bar */}
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-navy-deep via-gold-500 to-navy-deep opacity-90" />
    </div>
  );
}
