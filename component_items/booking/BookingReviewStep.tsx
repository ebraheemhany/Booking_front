"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useLocale, useTranslations } from "next-intl";
import { formatDate, formatTime } from "@/lib/format";
import { tripTypeLabelKey } from "@/lib/trip";
import Image from "next/image";
import { MapPin, CalendarDays, Clock, Hourglass, Users, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import type { TripDetailsData } from "./TripDetailsStep";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { getTripQuote } from "@/lib/pricing";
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
  const locale = useContentLocale();
  const uiLocale = useLocale();
  const quote = getTripQuote(car, tripData);
  const kmIncluded = car.pricing.private?.kmIncluded ?? Infinity;
  const isTooFar =
    quote.hours !== null && distanceKm !== null && distanceKm > kmIncluded;
  const { formattedPrice, currency, isLoading } = useConvertedPrice(quote.total);

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* السيارة المختارة */}
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
          <Image
            src={car.specs.image}
            alt=""
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{t("selectedCar")}</p>
          <p className="text-sm font-bold text-foreground">{car.specs.name[locale]}</p>
        </div>
      </div>

      {/* تفاصيل الرحلة */}
      <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
        <p className="text-sm font-bold text-foreground/85">
          {tripData.tripType ? t(tripTypeLabelKey[tripData.tripType]) : ""}
        </p>

        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              A
            </span>
            <p className="text-sm text-muted-foreground">{tripData.pointA?.address}</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              B
            </span>
            <p className="text-sm text-muted-foreground">{tripData.pointB?.address}</p>
          </div>
        </div>

        <div className="h-px bg-muted" />

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
            {tripData.date && formatDate(tripData.date, uiLocale)}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 text-muted-foreground" />
            {formatTime(tripData.time, uiLocale)}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4 text-muted-foreground" />
            {t("passengersCount", { count: tripData.passengers })}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="h-4 w-4 text-muted-foreground" />
            {t("luggageCount", { count: tripData.luggage })}
          </div>
          {quote.hours !== null && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Hourglass className="h-4 w-4 text-muted-foreground" />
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
      <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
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
        {isTooFar && (
          <p className="rounded-lg bg-primary/15 p-3 text-sm">
            {t("extraKm", { km: distanceKm, included: kmIncluded })}
          </p>
        )}
      </div>

      {/* الأزرار */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="h-12 flex-1 border-border bg-transparent font-bold text-foreground hover:bg-muted"
        >
          {t("back")}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isSubmitting}
          className="h-12 flex-[2] bg-primary font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {isSubmitting ? t("confirming") : t("confirmBooking")}
        </Button>
      </div>
    </div>
  );
}