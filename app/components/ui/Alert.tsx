import type { HTMLAttributes } from "react";

type AlertTone = "info" | "success" | "warning" | "error";
const tones: Record<AlertTone, string> = {
  info: "bg-info-surface text-info",
  success: "bg-success-surface text-success",
  warning: "bg-warning-surface text-warning",
  error: "bg-error-surface text-error",
};
export function Alert({
  tone = "info",
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & { tone?: AlertTone }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      {...props}
      className={`rounded-input border border-current p-4 ${tones[tone]} ${className}`}
    />
  );
}
