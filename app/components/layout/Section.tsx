import type { HTMLAttributes } from "react";

export function Section({
  className = "",
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section {...props} className={`py-[var(--section-space)] ${className}`} />
  );
}
