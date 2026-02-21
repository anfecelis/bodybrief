import type { ButtonHTMLAttributes } from "react";

import clsx from "clsx";

type Variant = "primary" | "secondary" | "accent" | "outline";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-white hover:brightness-105 shadow-soft",
  secondary: "bg-secondary text-white hover:brightness-105 shadow-soft",
  accent: "bg-accent text-white hover:brightness-105 shadow-soft",
  outline: "border border-textSecondary/30 bg-surface text-textPrimary hover:bg-background",
};

export default function PrimaryButton({
  className,
  variant = "primary",
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "rounded-xl px-4 py-2.5 text-sm font-semibold",
        "transition active:scale-[0.99]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "disabled:opacity-60",
        variantClasses[variant],
        className,
      )}
    />
  );
}
