"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useCountries } from "@/hooks/useCountries";
import { getCountryName } from "@/lib/country";
import { dialCodes } from "./dialCodes";

interface PhoneCodeSelectProps {
  value: string; // dial code زي "+20"
  onChange: (code: string) => void;
  /** جوه حقل الهاتف نفسه، من غير إطار */
  plain?: boolean;
}

export function PhoneCodeSelect({
  value,
  onChange,
  plain = false,
}: PhoneCodeSelectProps) {
  const t = useTranslations("Checkout");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  // الأعلام بس من الـ API، فالقائمة شغالة حتى لو هو واقع
  const { countries } = useCountries();
  const flags = useMemo(
    () => new Map(countries.map((c) => [c.code, c.flagUrl])),
    [countries],
  );

  const renderFlag = (code: string) => {
    const src = flags.get(code);
    return (
      src && (
        <Image
          src={src}
          alt=""
          width={18}
          height={13}
          unoptimized
          className="shrink-0 rounded-sm object-cover"
        />
      )
    );
  };

  const selected = Object.keys(dialCodes).find(
    (code) => dialCodes[code] === value,
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`${t("phoneCode")} ${value}`}
        className={`flex shrink-0 items-center justify-between gap-1.5 font-bold text-foreground transition-colors ${
          plain
            ? "rounded-2xl border-e border-border px-4 hover:bg-secondary"
            : `h-11 w-28 rounded-lg border bg-muted px-2.5 text-sm ${
                open
                  ? "border-primary/40 ring-2 ring-primary/25"
                  : "border-border hover:border-primary/40"
              }`
        }`}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          {selected && renderFlag(selected)}
          <span dir="ltr">{value}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="max-h-72 w-64 overflow-y-auto border-border bg-card p-1.5 text-foreground"
      >
        <div className="flex flex-col">
          {Object.entries(dialCodes).map(([code, dial]) => (
            <button
              key={code}
              type="button"
              aria-pressed={dial === value}
              onClick={() => {
                onChange(dial);
                setOpen(false);
              }}
              className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-start text-sm transition-colors ${
                dial === value
                  ? "bg-primary/15 font-bold text-brand"
                  : "text-foreground/85 hover:bg-muted"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                {renderFlag(code)}
                <span className="truncate">{getCountryName(code, locale)}</span>
              </span>
              <span dir="ltr" className="text-muted-foreground">
                {dial}
              </span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
