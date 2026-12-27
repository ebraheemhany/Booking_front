"use client";

import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";

const stepClass =
  "flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card transition-colors hover:border-gold hover:bg-gold hover:text-night disabled:pointer-events-none disabled:opacity-35";

export function CounterField({
  icon: Icon,
  label,
  value,
  min,
  max = Infinity,
  onChange,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  min: number;
  max?: number;
  onChange: (v: number) => void;
}) {
  const t = useTranslations("Common");

  return (
    <div className="flex min-h-14 flex-1 items-center justify-between gap-2 rounded-2xl bg-muted px-4 py-2">
      <div className="flex min-w-0 items-center gap-2.5 text-sm font-medium">
        <Icon className="h-4 w-4 shrink-0 text-brand lg:max-2xl:hidden" />
        {label}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          aria-label={t("decrease", { label })}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className={stepClass}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span aria-live="polite" className="w-6 text-center font-bold">
          {value}
        </span>
        <button
          type="button"
          aria-label={t("increase", { label })}
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          className={stepClass}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
