export default function BrandBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-slate-base" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-15%,rgba(132,145,163,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_0%_100%,rgba(26,58,107,0.18),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_30%,rgba(201,169,98,0.08),transparent_45%)]" />
      <div className="absolute inset-0 grid-overlay opacity-[0.2]" />
      <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-navy-brand via-gold-500 to-navy-brand" />
    </div>
  );
}
