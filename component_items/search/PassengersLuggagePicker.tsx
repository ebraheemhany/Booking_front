"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { X, Users, Briefcase, Plus, Minus } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface CounterRowProps {
  icon: React.ElementType;
  label: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
}

function CounterRow({
  icon: Icon,
  label,
  value,
  min,
  onChange,
}: CounterRowProps) {
  const t = useTranslations("Common");

  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={t("increase", { label })}
          onClick={() => onChange(value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <span className="w-6 text-center text-sm font-bold text-foreground">
          {value}
        </span>
        <button
          type="button"
          aria-label={t("decrease", { label })}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted disabled:opacity-30"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-foreground/85">{label}</span>
        <Icon className="h-4 w-4 text-brand" />
      </div>
    </div>
  );
}

interface PassengersLuggagePickerProps {
  passengers: number;
  luggage: number;
  onChange: (passengers: number, luggage: number) => void;
}

export function PassengersLuggagePicker({
  passengers,
  luggage,
  onChange,
}: PassengersLuggagePickerProps) {
  const t = useTranslations("SearchBar");
  const tBooking = useTranslations("Booking");
  const tCommon = useTranslations("Common");
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="flex w-full items-center gap-1 text-sm font-bold text-foreground">
        <span className="truncate">
          {tBooking("passengersCount", { count: passengers })}
        </span>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-72 border-border bg-card p-0 text-foreground"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <button aria-label={tCommon("close")} onClick={() => setOpen(false)}>
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
          <p className="text-sm font-bold">{t("passengersAndLuggage")}</p>
        </div>

        <div className="flex flex-col divide-y divide-border px-4">
          <CounterRow
            icon={Users}
            label={t("passengersLabel")}
            value={passengers}
            min={1}
            onChange={(v) => onChange(v, luggage)}
          />
          <CounterRow
            icon={Briefcase}
            label={t("luggageLabel")}
            value={luggage}
            min={0}
            onChange={(v) => onChange(passengers, v)}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
