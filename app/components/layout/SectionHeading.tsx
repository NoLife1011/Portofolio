import type { ReactNode } from "react";

export function SectionHeading({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <div className="mb-6 space-y-3">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description && (
        <p className="max-w-prose text-secondary">{description}</p>
      )}
    </div>
  );
}
