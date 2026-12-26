"use client";

import { useState, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Search, X, ChevronDown, Globe } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useCountries } from "@/hooks/useCountries";
import { getCountryName } from "@/lib/country";

interface CountryPickerProps {
  value: string | null;
  onChange: (code: string) => void;
}

const popularCodes = ["EG", "SA", "AE", "KW", "QA", "BH"];

export function CountryPicker({ value, onChange }: CountryPickerProps) {
  const t = useTranslations("Checkout");
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { countries, isLoading } = useCountries();

  const getName = (c: { code: string }) => getCountryName(c.code, locale);

  const selected = countries.find((c) => c.code === value);

  const popularCountries = useMemo(
    () =>
      popularCodes
        .map((code) => countries.find((c) => c.code === code))
        .filter(Boolean),
    [countries],
  ) as typeof countries;

  const filtered = query
    ? countries.filter((c) =>
        getName(c).toLowerCase().includes(query.toLowerCase()),
      )
    : null;

  const handleSelect = (code: string) => {
    onChange(code);
    setOpen(false);
    setQuery("");
  };

  const listToShow = filtered ?? popularCountries;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-start transition-colors ${
          open
            ? "border-primary/40 ring-2 ring-primary/25"
            : "border-border bg-muted"
        }`}
      >
        <Globe className="h-4 w-4 shrink-0 text-muted-foreground/70" />
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
            {t("country")}
          </p>
          <p className="flex items-center gap-2 truncate text-sm font-bold text-foreground">
            {selected ? (
              <>
                <Image
                  src={selected.flagUrl}
                  alt=""
                  width={18}
                  height={13}
                  unoptimized
                  className="rounded-sm object-cover"
                />
                <span>{getName(selected)}</span>
              </>
            ) : (
              <span className="font-normal text-muted-foreground">
                {t("selectCountry")}
              </span>
            )}
          </p>
        </div>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-80 border-border bg-card p-0 text-foreground"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="text-sm font-bold">{t("country")}</p>
          <button
            type="button"
            aria-label={tCommon("close")}
            onClick={() => setOpen(false)}
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        <div className="border-b border-border p-3">
          <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchCountry")}
              className="h-auto border-none bg-transparent p-0 text-sm text-foreground shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-0"
            />
          </div>
        </div>

        <div className="max-h-72 overflow-y-auto">
          {isLoading ? (
            <p className="px-4 py-6 text-center text-sm text-muted-foreground">
              {t("loadingCountries")}
            </p>
          ) : (
            <>
              {!query && (
                <p className="px-4 pt-3 pb-1 text-xs text-muted-foreground">
                  {t("mostSelected")}
                </p>
              )}
              <div className="flex flex-col divide-y divide-border">
                {listToShow.map((country) => {
                  const isSelected = value === country.code;
                  return (
                    <button
                      key={country.code}
                      onClick={() => handleSelect(country.code)}
                      className={`flex items-center gap-3 px-4 py-3 text-start text-sm transition-colors hover:bg-muted ${
                        isSelected
                          ? "font-bold text-brand"
                          : "text-foreground/85"
                      }`}
                    >
                      <Image
                        src={country.flagUrl}
                        alt=""
                        width={20}
                        height={14}
                        unoptimized
                        className="rounded-sm object-cover"
                      />
                      {getName(country)}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
