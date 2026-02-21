"use client";

import clsx from "clsx";

interface RangeProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
  className?: string;
}

export default function Range({
  value,
  min = 0,
  max = 10,
  step = 1,
  onChange,
  className,
}: RangeProps) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className={clsx(
        "h-2 w-full cursor-pointer appearance-none rounded-full bg-background",
        "accent-primary",
        className,
      )}
    />
  );
}
