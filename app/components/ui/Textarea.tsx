import { useId, type TextareaHTMLAttributes } from "react";
import { fieldClassName } from "./Input";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  hint?: string;
};
export function Textarea({
  label,
  error,
  hint,
  id,
  className = "",
  "aria-describedby": describedBy,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = `${fieldId}-description`;
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={fieldId} className="block text-sm font-medium">
        {label}
      </label>
      <textarea
        {...props}
        id={fieldId}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={
          [describedBy, (error || hint) && descriptionId]
            .filter(Boolean)
            .join(" ") || undefined
        }
        className={`${fieldClassName} min-h-30 resize-y ${className}`}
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
