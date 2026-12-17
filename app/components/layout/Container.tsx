import type { HTMLAttributes } from "react";

export function Container({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} className={`px-[var(--layout-gutter)] ${className}`}>
      <div className="mx-auto w-full max-w-[var(--layout-max)]">{children}</div>
    </div>
  );
}
