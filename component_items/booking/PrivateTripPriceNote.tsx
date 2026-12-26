"use client";

import { useTranslations } from "next-intl";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { getPriceBasis, getTripQuote, MIN_HOURS } from "@/lib/pricing";
import type { TripDetailsData } from "./TripDetailsStep";

interface PrivateTripPriceNoteProps {
  trip: TripDetailsData;
  /** من غير سيارة بيظهر الحد الأدنى للساعات بس */
  car?: Pick<CarCardData, "pricing">;
}

/** بيشرح سعر المشوار الخاص اتحسب إزاي */
export function PrivateTripPriceNote({ trip, car }: PrivateTripPriceNoteProps) {
  const t = useTranslations("Booking");
  const hourly = car?.pricing.private;
  const { formattedPrice, currency } = useConvertedPrice(hourly?.perHour ?? 0);
  const basis = getPriceBasis(trip);
  const min = t("hoursCount", { count: MIN_HOURS });

  let note = t("minHours", { min });
  if (basis === "arrival") note = t("airportPriceArrival");
  else if (basis === "departure") note = t("airportPriceDeparture");
  else if (car && getTripQuote(car, trip).isDailyCap) note = t("dailyCap");
  else if (hourly)
    note = t("hourlyRate", {
      price: `${formattedPrice} ${currency}`,
      km: hourly.kmIncluded,
      min,
    });

  return <p className="text-xs text-muted-foreground">{note}</p>;
}
