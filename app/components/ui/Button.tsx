import type { ComponentPropsWithRef, AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
const variants: Record<ButtonVariant, string> = {
  primary:
    "border-functional bg-primary text-on-accent enabled:hover:bg-primary-hover enabled:active:bg-primary-active",
  secondary:
    "border-functional bg-surface text-content enabled:hover:bg-elevated",
  ghost: "border-transparent bg-transparent text-link enabled:hover:underline",
};
const base =
  "control-transition inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold leading-[1.4] disabled:cursor-not-allowed disabled:border-functional disabled:bg-disabled-surface disabled:text-disabled";

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: ButtonVariant;
  loading?: boolean;
  loadingLabel?: string;
  large?: boolean;
};

export function Button({
  variant = "primary",
  loading = false,
  loadingLabel = "Sedang memproses…",
  large = false,
  disabled,
  children,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${base} ${variants[variant]} ${large ? "min-h-13 px-6" : ""} ${className}`}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
};
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  const linkVariants: Record<ButtonVariant, string> = {
    primary:
      "border-functional bg-primary text-on-accent hover:bg-primary-hover active:bg-primary-active",
    secondary: "border-functional bg-surface text-content hover:bg-elevated",
    ghost: "border-transparent bg-transparent text-link hover:underline",
  };
  return (
    <a {...props} className={`${base} ${linkVariants[variant]} ${className}`} />
  );
}
