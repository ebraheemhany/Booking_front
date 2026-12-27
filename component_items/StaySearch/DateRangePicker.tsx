"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { format, differenceInCalendarDays, addDays } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

export interface DateRangeValue {
  checkIn: Date | null;
  checkOut: Date | null;
}

interface DateRangePickerProps {
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  /** لو زرار تاني في الصفحة بيفتح التقويم */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function DateRangePicker({
  value,
  onChange,
  open: openProp,
  onOpenChange,
}: DateRangePickerProps) {
  const t = useTranslations("StaySearch");
  const locale = useLocale();
  const dateLocale = locale === "ar" ? ar : enUS;
  const [innerOpen, setInnerOpen] = useState(false);
  const open = openProp ?? innerOpen;
  const setOpen = onOpenChange ?? setInnerOpen;

  const nights =
    value.checkIn && value.checkOut
      ? differenceInCalendarDays(value.checkOut, value.checkIn)
      : 0;

  const setOneNight = (start: Date) =>
    onChange({ checkIn: start, checkOut: addDays(start, 1) });

  // نهاية الأسبوع: من الخميس الجاي للسبت
  const setWeekend = () => {
    const today = new Date();
    const thursday = addDays(today, (4 - today.getDay() + 7) % 7);
    onChange({ checkIn: thursday, checkOut: addDays(thursday, 2) });
  };

  const label =
    value.checkIn && value.checkOut
      ? `${format(value.checkIn, "d MMMM", { locale: dateLocale })} – ${format(
          value.checkOut,
          "d MMMM",
          { locale: dateLocale },
        )}`
      : t("selectDates");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={`flex flex-1 items-center gap-3 px-4 py-3 text-start transition-colors ${
          open ? "ring-2 ring-inset ring-primary" : ""
        }`}
      >
        <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground/70" />
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
            {t("when")}
          </p>
          <p className="truncate text-sm font-bold text-foreground">{label}</p>
        </div>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-auto border-border bg-card p-0 text-foreground"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="text-sm font-bold">{t("selectDates")}</p>
          {nights > 0 && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
              {t("nightsCount", { count: nights })}
            </span>
          )}
        </div>

        <div className="flex gap-2 border-b border-border px-4 py-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOneNight(new Date())}
            className="border-border bg-transparent text-foreground/85 hover:bg-muted"
          >
            {t("today")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOneNight(addDays(new Date(), 1))}
            className="border-border bg-primary/15 text-brand hover:bg-primary/15"
          >
            {t("tomorrow")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={setWeekend}
            className="border-border bg-transparent text-foreground/85 hover:bg-muted"
          >
            {t("weekend")}
          </Button>
        </div>

        <Calendar
          mode="range"
          min={1}
          numberOfMonths={2}
          // شهر واحد يكفي على الموبايل
          className="max-md:[&_.rdp-month:nth-of-type(n+2)]:hidden"
          selected={{
            from: value.checkIn ?? undefined,
            to: value.checkOut ?? undefined,
          }}
          onSelect={(range) =>
            onChange({
              checkIn: range?.from ?? null,
              checkOut: range?.to ?? null,
            })
          }
          locale={dateLocale}
          disabled={{ before: new Date() }}
        />

        <div className="p-3">
          <Button
            onClick={() => setOpen(false)}
            disabled={!value.checkIn || !value.checkOut}
            className="h-11 w-full bg-primary font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
          >
            {t("confirmNights", { count: nights })}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
