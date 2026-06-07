export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface ButtonProps {
  variant?: ButtonVariant;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  "aria-label"?: string;
}

import { useId } from "react";

const variantClassName: Record<ButtonVariant, string> = {
  primary: "btn btn--primary",
  secondary: "btn btn--secondary",
  ghost: "btn btn--ghost",
  danger: "btn btn--danger",
};

export function Button({
  variant = "primary",
  disabled = false,
  type = "button",
  onClick,
  children,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const autoId = useId();
  const label = ariaLabel ?? (typeof children === "string" ? children : undefined);

  return (
    <button
      id={autoId}
      type={type}
      className={variantClassName[variant]}
      disabled={disabled}
      aria-label={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
