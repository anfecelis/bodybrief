import type { ReactNode } from "react";

interface FieldLabelProps {
  title: string;
  hint?: string;
  right?: ReactNode;
}

export default function FieldLabel({ title, hint, right }: FieldLabelProps) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <div className="text-sm font-extrabold text-textPrimary">{title}</div>
        {hint ? <div className="text-xs text-textSecondary">{hint}</div> : null}
      </div>
      {right}
    </div>
  );
}
