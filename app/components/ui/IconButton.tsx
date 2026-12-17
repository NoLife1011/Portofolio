import type { ComponentPropsWithRef } from "react";
import { Button } from "./Button";

type IconButtonProps = ComponentPropsWithRef<"button"> & {
  label: string;
};
export function IconButton({ label, children, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      variant="secondary"
      aria-label={label}
      className={`rounded-input p-2 ${props.className ?? ""}`}
    >
      <span aria-hidden="true">{children}</span>
    </Button>
  );
}
