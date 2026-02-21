import type { ReactNode } from "react";

import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-3xl p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}
