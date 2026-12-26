"use client";

import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";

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
    <div className="flex flex-1 items-center justify-between rounded-xl border border-border px-4 py-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={t("increase", { label })}
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:opacity-30"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <span className="w-5 text-center text-sm font-bold text-foreground">
          {value}
        </span>
        <button
          type="button"
          aria-label={t("decrease", { label })}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:opacity-30"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-2 text-sm text-foreground/85">
        {label}
        <Icon className="h-4 w-4 text-brand" />
      </div>
    </div>
  );
}
