import type { HTMLAttributes } from "react";

export function Tag({
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`inline-flex rounded-full bg-elevated px-3 py-1 text-xs font-medium text-content ${className}`}
    />
  );
}
