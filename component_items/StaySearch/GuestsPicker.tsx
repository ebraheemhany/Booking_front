"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Users, Plus, Minus } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export interface GuestsValue {
  adults: number;
  children: number;
}

interface GuestsPickerProps {
  value: GuestsValue;
  onChange: (value: GuestsValue) => void;
}

function CounterRow({
  label,
  hint,
  value,
  min,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  const t = useTranslations("Common");

  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-bold text-foreground">{label}</p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={t("decrease", { label })}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:opacity-30"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-4 text-center text-sm font-bold text-foreground">
          {value}
        </span>
        <button
          type="button"
          aria-label={t("increase", { label })}
          onClick={() => onChange(value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function GuestsPicker({ value, onChange }: GuestsPickerProps) {
  const t = useTranslations("StaySearch");
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={`flex flex-1 items-center gap-3 px-4 py-3 text-start transition-colors ${
          open ? "ring-2 ring-inset ring-primary" : ""
        }`}
      >
        <Users className="h-4 w-4 shrink-0 text-muted-foreground/70" />
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
            {t("guests")}
          </p>
          <p className="truncate text-sm font-bold text-foreground">
            {t("guestsCount", { count: value.adults + value.children })}
          </p>
        </div>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-80 border-border bg-card p-4 text-foreground"
      >
        <div className="flex items-center justify-between border-b border-border">
          <p className="pb-2 text-sm font-bold">{t("guests")}</p>
        </div>

        <div className="divide-y divide-border">
          <CounterRow
            label={t("adults")}
            hint={t("adultsHint")}
            value={value.adults}
            min={1}
            onChange={(adults) => onChange({ ...value, adults })}
          />
          <CounterRow
            label={t("children")}
            hint={t("childrenHint")}
            value={value.children}
            min={0}
            onChange={(children) => onChange({ ...value, children })}
          />
        </div>

        {value.children > 0 && (
          <p className="mt-2 text-xs text-muted-foreground">{t("childrenPriceNote")}</p>
        )}

        <Button
          onClick={() => setOpen(false)}
          className="mt-4 h-11 w-full bg-primary font-bold text-primary-foreground hover:bg-primary/90"
        >
          {t("confirm")}
        </Button>
      </PopoverContent>
    </Popover>
  );
}
