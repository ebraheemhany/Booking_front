"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatDate, formatTime } from "@/lib/format";
import { tripTypeLabelKey } from "@/lib/trip";
import {
  MapPin,
  CalendarDays,
  Clock,
  Hourglass,
  Users,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import type { TripDetailsData } from "./TripDetailsStep";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { getExtraKm, getTripQuote } from "@/lib/pricing";
import { PrivateTripPriceNote } from "./PrivateTripPriceNote";

interface BookingReviewStepProps {
  tripData: TripDetailsData;
  car: CarCardData;
  distanceKm: number | null;
  onConfirm: () => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

export function BookingReviewStep({
  tripData,
  car,
  distanceKm,
  onConfirm,
  onBack,
  isSubmitting,
}: BookingReviewStepProps) {
  const t = useTranslations("Booking");
  const uiLocale = useLocale();
  const quote = getTripQuote(car, tripData);
  const extraKm = getExtraKm(car, tripData, distanceKm);
  const { formattedPrice, currency, isLoading } = useConvertedPrice(
    quote.total,
  );

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* تفاصيل الرحلة */}
      <div className="space-y-3 rounded-3xl border border-border bg-card p-5 sm:p-6">
        <h2 className="text-2xl text-brand">
          {tripData.tripType ? t(tripTypeLabelKey[tripData.tripType]) : ""}
        </h2>

        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              A
            </span>
            <p className="font-medium">{tripData.pointA?.address}</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              B
            </span>
            <p className="font-medium">{tripData.pointB?.address}</p>
          </div>
        </div>

        <div className="h-px bg-muted" />

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalendarDays className="h-4 w-4 shrink-0 text-brand" />
            {tripData.date && formatDate(tripData.date, uiLocale)}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 shrink-0 text-brand" />
            {formatTime(tripData.time, uiLocale)}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4 shrink-0 text-brand" />
            {t("passengersCount", { count: tripData.passengers })}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="h-4 w-4 shrink-0 text-brand" />
            {t("luggageCount", { count: tripData.luggage })}
          </div>
          {quote.hours !== null && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Hourglass className="h-4 w-4 shrink-0 text-brand" />
              {t("hoursCount", { count: quote.hours })}
            </div>
          )}
        </div>

        {distanceKm !== null && (
          <div className="flex items-center gap-2 border-t border-border pt-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-brand" />
            {t("distanceKm", { km: distanceKm })}
          </div>
        )}
      </div>

      {/* السعر الإجمالي */}
      <div className="space-y-3 rounded-3xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {t("totalPrice")}
          </span>
          {isLoading ? (
            <span className="inline-block h-6 w-24 animate-pulse rounded bg-muted" />
          ) : (
            <span className="text-xl font-bold text-foreground">
              {formattedPrice}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                {currency}
              </span>
            </span>
          )}
        </div>
        {tripData.tripType === "private" && (
          <PrivateTripPriceNote trip={tripData} car={car} />
        )}
        {extraKm && (
          <p className="rounded-lg bg-primary/15 p-3 text-sm">
            {t("extraKm", extraKm)}
          </p>
        )}
      </div>

      {/* الأزرار */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="h-13 rounded-full text-base flex-1 border-border bg-transparent font-bold text-foreground hover:bg-muted"
        >
          {t("back")}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isSubmitting}
          className="h-13 rounded-full text-base flex-[2] bg-primary font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {isSubmitting ? t("confirming") : t("confirmBooking")}
        </Button>
      </div>
    </div>
  );
}
