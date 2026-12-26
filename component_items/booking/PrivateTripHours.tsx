"use client";

import { useTranslations } from "next-intl";
import { Hourglass } from "lucide-react";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { getPriceBasis, MAX_HOURS, MIN_HOURS } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { CounterField } from "./CounterField";
import { PrivateTripPriceNote } from "./PrivateTripPriceNote";
import type { TripDetailsData } from "./TripDetailsStep";

interface PrivateTripHoursProps {
  trip: TripDetailsData;
  onChange: (hours: number) => void;
  car?: Pick<CarCardData, "pricing">;
  className?: string;
}

/** عدد ساعات المشوار الخاص. بيختفي لو المشوار متحسب بسعر المطار */
export function PrivateTripHours({
  trip,
  onChange,
  car,
  className,
}: PrivateTripHoursProps) {
  const t = useTranslations("Booking");

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {getPriceBasis(trip) === "private" && (
        <CounterField
          icon={Hourglass}
          label={t("hours")}
          value={trip.hours}
          min={MIN_HOURS}
          max={MAX_HOURS}
          onChange={onChange}
        />
      )}
      <PrivateTripPriceNote trip={trip} car={car} />
    </div>
  );
}
