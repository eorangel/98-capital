import Image from "next/image";

type LogoProps = {
  variant?: "hero" | "nav" | "footer";
  className?: string;
  priority?: boolean;
};

const sizes = {
  hero: { width: 400, height: 184, className: "h-auto w-[min(380px,82vw)]" },
  nav: { width: 160, height: 74, className: "h-10 w-auto" },
  footer: { width: 180, height: 83, className: "h-12 w-auto" },
};

export default function Logo({
  variant = "nav",
  className = "",
  priority = false,
}: LogoProps) {
  const size = sizes[variant];

  return (
    <Image
      src="/logo-98-capital.png"
      alt="98' Capital"
      width={size.width}
      height={size.height}
      priority={priority || variant === "hero"}
      className={`${size.className} ${className}`.trim()}
    />
  );
}
