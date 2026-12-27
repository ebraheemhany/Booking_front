"use client";

import { useTranslations } from "next-intl";
import {
  CalendarClock,
  MapPinned,
  PlaneLanding,
  PlaneTakeoff,
} from "lucide-react";
import { ALL_TRIP_TYPES, tripTypeLabelKey } from "@/lib/trip";
import type { TripType } from "./TripDetailsStep";

const icons: Record<TripType, React.ElementType> = {
  arrival: PlaneLanding,
  departure: PlaneTakeoff,
  private: MapPinned,
  dailyRental: CalendarClock,
};

interface TripTypeSelectorProps {
  value: TripType | null;
  onChange: (value: TripType) => void;
  /** الأنواع المسموح ظهورها. لو مش محدد، بتتعرض الأنواع الأربعة كلهم. */
  allowedTripTypes?: TripType[];
}

export function TripTypeSelector({
  value,
  onChange,
  allowedTripTypes = ALL_TRIP_TYPES,
}: TripTypeSelectorProps) {
  const t = useTranslations("Booking");

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {allowedTripTypes.map((type) => {
          const Icon = icons[type];
          const isSelected = value === type;
          return (
            <button
              key={type}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(type)}
              className={`flex min-h-14 items-center gap-3 rounded-2xl px-4 py-3 text-start leading-snug font-semibold transition-colors ${
                isSelected
                  ? "bg-night text-white dark:bg-gold dark:text-night"
                  : "bg-muted hover:bg-secondary"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  isSelected ? "text-gold dark:text-night" : "text-brand"
                }`}
              />
              <span className="min-w-0 wrap-break-word">
                {t(tripTypeLabelKey[type])}
              </span>
            </button>
          );
        })}
      </div>
      {value && (
        <p className="mt-3 text-sm text-muted-foreground">
          {t(`${tripTypeLabelKey[value]}Desc`)}
        </p>
      )}
    </div>
  );
}
