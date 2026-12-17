import type { HTMLAttributes } from "react";

export function BentoGrid({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`grid grid-cols-4 gap-[var(--layout-gap)] md:grid-cols-8 lg:grid-cols-12 ${className}`}
    />
  );
}
