type LogoProps = {
  variant?: "hero" | "nav" | "footer";
  className?: string;
};

const widths = {
  hero: "min(400px, 86vw)",
  nav: "156px",
  footer: "188px",
};

/** Vector logo — transparent background, works on light & dark surfaces */
export default function Logo({ variant = "nav", className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 400 110"
      role="img"
      aria-label="98' Capital"
      className={className}
      style={{ width: widths[variant], height: "auto" }}
    >
      {/* Gold outer frame */}
      <path
        d="M 6 6 H 360 V 104 H 6 Z M 360 6 V 86 H 394 V 104 H 360"
        fill="none"
        stroke="#C9A962"
        strokeWidth="4.5"
      />
      {/* Navy inner frame around 98' */}
      <path
        d="M 22 22 H 230 V 88 H 22 Z M 230 22 V 42 H 250"
        fill="none"
        stroke="#1a3a6b"
        strokeWidth="2.5"
      />
      <text
        x="34"
        y="76"
        fill="#1a3a6b"
        fontFamily="var(--font-cormorant), Georgia, serif"
        fontSize="58"
        fontWeight="600"
      >
        98&apos;
      </text>
      <text
        x="258"
        y="68"
        fill="#1a3a6b"
        fontFamily="var(--font-cormorant), Georgia, serif"
        fontSize="22"
        fontWeight="500"
        letterSpacing="5"
      >
        CAPITAL
      </text>
    </svg>
  );
}
