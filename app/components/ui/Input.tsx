import { useId, type InputHTMLAttributes } from "react";

export const fieldClassName =
  "block min-h-12 w-full rounded-input border border-functional bg-elevated px-4 py-3 text-base text-content placeholder:text-muted aria-invalid:border-error disabled:cursor-not-allowed disabled:text-disabled";
type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
};
export function Input({
  label,
  error,
  hint,
  id,
  className = "",
  "aria-describedby": describedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = `${fieldId}-description`;
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={fieldId} className="block text-sm font-medium">
        {label}
      </label>
      <input
        {...props}
        id={fieldId}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={
          [describedBy, (error || hint) && descriptionId]
            .filter(Boolean)
            .join(" ") || undefined
        }
        className={`${fieldClassName} ${className}`}
      />
      {(error || hint) && (
        <p
          id={descriptionId}
          className={`text-sm ${error ? "text-error" : "text-secondary"}`}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
