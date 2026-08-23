export default function BrandBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-slate-base" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(122,133,150,0.35),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_80%,rgba(26,58,107,0.12),transparent_50%)]" />
      <div className="absolute inset-0 grid-overlay opacity-[0.12]" />
      <div className="absolute inset-0 noise-overlay opacity-[0.02]" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
    </div>
  );
}
