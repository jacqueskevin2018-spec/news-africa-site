import Link from "next/link";

const variants = {
  primary:
    "bg-[var(--color-gold)] text-[var(--color-ink)] shadow-[0_18px_45px_rgba(18,63,42,0.18)] hover:bg-[#e1b85f]",
  secondary:
    "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/18",
  light:
    "border border-[var(--color-line)] bg-white text-[var(--color-forest)] hover:border-[var(--color-gold)] hover:bg-[#fbfaf4]",
  dark:
    "bg-[var(--color-forest)] text-white hover:bg-[#0d3020]",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  target,
  rel,
  type,
}) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`;
  const isExternal = typeof href === "string" && href.startsWith("http");

  if (href) {
    return (
      <Link
        className={classes}
        href={href}
        rel={rel ?? (isExternal ? "noopener noreferrer" : undefined)}
        target={target ?? (isExternal ? "_blank" : undefined)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type ?? "button"}>
      {children}
    </button>
  );
}
