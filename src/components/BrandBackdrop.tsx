export default function BrandBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base institutional navy */}
      <div className="absolute inset-0 bg-navy-deep" />

      {/* Depth gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(21,46,82,0.95),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_100%_50%,rgba(201,169,98,0.07),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_0%_100%,rgba(15,39,68,0.9),transparent_55%)]" />

      {/* Subtle vignette for trust & focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(2,8,18,0.55)_100%)]" />

      {/* Fine grid — institutional precision */}
      <div className="absolute inset-0 grid-overlay opacity-[0.18]" />

      {/* Horizontal accent line */}
      <div className="absolute left-0 right-0 top-[42vh] h-px bg-gradient-to-r from-transparent via-gold-500/15 to-transparent" />

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay opacity-[0.035]" />
    </div>
  );
}
