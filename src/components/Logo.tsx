import Image from "next/image";

type LogoProps = {
  variant?: "hero" | "nav" | "footer";
  className?: string;
  priority?: boolean;
};

const sizes = {
  hero: { width: 420, height: 180, className: "h-auto w-[min(420px,88vw)]" },
  nav: { width: 168, height: 72, className: "h-10 w-auto sm:h-11" },
  footer: { width: 200, height: 86, className: "h-12 w-auto" },
};

export default function Logo({ variant = "nav", className = "", priority = false }: LogoProps) {
  const size = sizes[variant];

  return (
    <Image
      src="/logo-98-capital.png"
      alt="98' Capital — Asset Management"
      width={size.width}
      height={size.height}
      priority={priority || variant === "hero"}
      className={`${size.className} ${className}`.trim()}
    />
  );
}
