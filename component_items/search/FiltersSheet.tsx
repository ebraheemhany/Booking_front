"use client";

import { useTranslations } from "next-intl";
import {
  Plane,
  CalendarClock,
  Briefcase,
  Accessibility,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { TripType } from "../booking/TripDetailsStep";

export type CarCategory = "all" | "vip" | "standard" | "family" | "comfort";

export interface FiltersState {
  carCategory: CarCategory;
  wheelchairAccessible: boolean;
  minBudget: number;
  maxBudget: number;
}

interface FiltersSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** نوع المشوار هو اللي بيحدد السعر، فالاتنين دايمًا نفس الاختيار */
  tripType: TripType;
  onTripTypeChange: (tripType: TripType) => void;
  allowedTripTypes: TripType[];
  filters: FiltersState;
  onChange: (filters: FiltersState) => void;
  matchingCarsCount: number;
  histogram: number[]; // توزيع عدد السيارات على شرائح السعر، لعرض الأعمدة فوق السلايدر
  budgetMin: number;
  budgetMax: number;
}

const tripPriceOptions: { value: TripType; icon: React.ElementType }[] = [
  { value: "arrival", icon: Plane },
  { value: "departure", icon: Plane },
  { value: "dailyRental", icon: CalendarClock },
  { value: "private", icon: Briefcase },
];

const tripPriceLabelKey: Record<TripType, string> = {
  arrival: "arrivalTrip",
  departure: "departureTrip",
  private: "privateTrip",
  dailyRental: "dailyRentalTrip",
};

const carCategoryOptions: CarCategory[] = [
  "all",
  "vip",
  "standard",
  "family",
  "comfort",
];
const carCategoryLabelKey: Record<CarCategory, string> = {
  all: "categoryAll",
  vip: "categoryVip",
  standard: "categoryStandard",
  family: "categoryFamily",
  comfort: "categoryComfort",
};

export function FiltersSheet({
  open,
  onOpenChange,
  tripType,
  onTripTypeChange,
  allowedTripTypes,
  filters,
  onChange,
  matchingCarsCount,
  histogram,
  budgetMin,
  budgetMax,
}: FiltersSheetProps) {
  const t = useTranslations("Filters");
  const maxBarHeight = Math.max(...histogram, 1);

  const update = (patch: Partial<FiltersState>) =>
    onChange({ ...filters, ...patch });

  const handleClearAll = () => {
    onChange({
      carCategory: "all",
      wheelchairAccessible: false,
      minBudget: budgetMin,
      maxBudget: budgetMax,
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-border bg-card p-0 text-foreground sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="text-foreground">{t("filters")}</SheetTitle>
        </SheetHeader>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* التسعير حسب المشوار */}
          <div>
            <p className="mb-3 text-sm font-bold text-foreground/85">
              {t("priceByTrip")}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {tripPriceOptions
                .filter(({ value }) => allowedTripTypes.includes(value))
                .map(({ value, icon: Icon }) => {
                  const isSelected = tripType === value;
                  return (
                    <button
                      key={value}
                      onClick={() => onTripTypeChange(value)}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                        isSelected
                          ? "border-primary bg-primary/15 font-bold text-brand"
                          : "border-border text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">
                        {t(tripPriceLabelKey[value])}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* فئة السيارة */}
          <div>
            <p className="mb-3 text-sm font-bold text-foreground/85">
              {t("carCategory")}
            </p>
            <div className="flex flex-wrap gap-2">
              {carCategoryOptions.map((value) => {
                const isSelected = filters.carCategory === value;
                return (
                  <button
                    key={value}
                    onClick={() => update({ carCategory: value })}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      isSelected
                        ? "border-primary bg-primary/15 font-bold text-brand"
                        : "border-border text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {t(carCategoryLabelKey[value])}
                  </button>
                );
              })}
            </div>
          </div>

          {/* إمكانية الوصول */}
          <div>
            <p className="mb-3 text-sm font-bold text-foreground/85">
              {t("accessibility")}
            </p>
            <button
              onClick={() =>
                update({ wheelchairAccessible: !filters.wheelchairAccessible })
              }
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                filters.wheelchairAccessible
                  ? "border-primary bg-primary/15 font-bold text-brand"
                  : "border-border text-muted-foreground hover:bg-muted"
              }`}
            >
              <Accessibility className="h-4 w-4" />
              {t("wheelchairAccessible")}
            </button>
          </div>

          {/* الميزانية */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold text-foreground/85">{t("budget")}</p>
              <span className="text-xs text-muted-foreground">
                {filters.minBudget.toLocaleString()}–
                {filters.maxBudget.toLocaleString()} EGP
              </span>
            </div>

            {/* Histogram */}
            <div className="mb-2 flex h-14 items-end gap-0.5">
              {histogram.map((count, i) => {
                const inRange =
                  budgetMin +
                    (i / histogram.length) * (budgetMax - budgetMin) >=
                    filters.minBudget &&
                  budgetMin +
                    (i / histogram.length) * (budgetMax - budgetMin) <=
                    filters.maxBudget;
                return (
                  <div
                    key={i}
                    style={{
                      height: `${Math.max((count / maxBarHeight) * 100, 6)}%`,
                    }}
                    className={`flex-1 rounded-sm ${inRange ? "bg-primary" : "bg-muted"}`}
                  />
                );
              })}
            </div>

            <Slider
              min={budgetMin}
              max={budgetMax}
              step={100}
              value={[filters.minBudget, filters.maxBudget]}
              onValueChange={(value) => {
                if (Array.isArray(value)) {
                  const [min, max] = value;
                  update({ minBudget: min, maxBudget: max });
                }
              }}
              className="mb-2"
            />

            <div className="mb-3 flex justify-between text-[11px] text-muted-foreground">
              <span>{budgetMin.toLocaleString()}</span>
              <span>
                {Math.round((budgetMin + budgetMax) / 2).toLocaleString()}
              </span>
              <span>{budgetMax.toLocaleString()}</span>
            </div>

            <div className="flex items-center gap-2">
              <Input
                type="number"
                value={filters.maxBudget}
                onChange={(e) => update({ maxBudget: Number(e.target.value) })}
                className="border-border bg-muted text-center text-sm text-foreground"
              />
              <Button
                variant="ghost"
                onClick={handleClearAll}
                className="shrink-0 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {t("resetBudget")}
              </Button>
              <Input
                type="number"
                value={filters.minBudget}
                onChange={(e) => update({ minBudget: Number(e.target.value) })}
                className="border-border bg-muted text-center text-sm text-foreground"
              />
            </div>
          </div>
        </div>

        <SheetFooter className="flex-row items-center justify-between gap-3 border-t border-border px-5 py-4">
          <button
            onClick={handleClearAll}
            className="text-sm font-bold text-muted-foreground underline-offset-2 hover:underline"
          >
            {t("clearAllFilters")}
          </button>
          <Button
            onClick={() => onOpenChange(false)}
            className="flex-1 bg-primary font-bold text-primary-foreground hover:bg-primary/90"
          >
            {t("showCars", { count: matchingCarsCount })}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
