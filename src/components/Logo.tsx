import Image from "next/image";

type LogoProps = {
  variant?: "hero" | "nav" | "footer";
  className?: string;
  priority?: boolean;
};

const sizes = {
  hero: { width: 480, height: 220, className: "h-auto w-[min(480px,90vw)]" },
  nav: { width: 180, height: 82, className: "h-11 w-auto sm:h-12" },
  footer: { width: 210, height: 96, className: "h-14 w-auto" },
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
