import type { HTMLAttributes } from "react";

type CardVariant = "project" | "skill" | "editorial" | "atmospheric";
const variants: Record<CardVariant, string> = {
  project: "rounded-project bg-surface",
  skill: "rounded-skill bg-surface",
  editorial: "rounded-editorial bg-surface",
  atmospheric: "rounded-atmospheric bg-[image:var(--gradient-midnight)]",
};
export function Card({
  variant = "editorial",
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: CardVariant }) {
  return (
    <div
      {...props}
      className={`min-w-0 border border-subtle p-[var(--card-padding)] ${variants[variant]} ${className}`}
    />
  );
}
