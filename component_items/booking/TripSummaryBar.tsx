"use client";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { useTripPriceLabel } from "@/hooks/useTripPriceLabel";
import { getExtraKm, getTripQuote } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/site";
import { tripTypeLabelKey } from "@/lib/trip";
import type { TripDetailsData } from "./TripDetailsStep";

interface TripSummaryBarProps {
  car: CarCardData;
  trip: TripDetailsData;
  distanceKm: number | null;
  canContinue: boolean;
  onNext: () => void;
}

/** السعر والخطوة الجاية في شريط واحد تحت الخريطة والبيانات */
export function TripSummaryBar({
  car,
  trip,
  distanceKm,
  canContinue,
  onNext,
}: TripSummaryBarProps) {
  const t = useTranslations("Booking");
  const tWhatsApp = useTranslations("WhatsApp");
  const quote = getTripQuote(car, trip);
  const priceLabel = useTripPriceLabel()(quote);
  const { formattedPrice, currency, isLoading } = useConvertedPrice(
    quote.total,
  );
  const extraKm = getExtraKm(car, trip, distanceKm);

  const message =
    trip.tripType && trip.pointA && trip.pointB
      ? tWhatsApp("trip", {
          trip: t(tripTypeLabelKey[trip.tripType]),
          from: trip.pointA.address,
          to: trip.pointB.address,
          passengers: trip.passengers,
        })
      : tWhatsApp("general");

  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-night p-5 text-white sm:p-6 lg:flex-row lg:items-center lg:justify-between dark:bg-card">
      <div className="flex flex-col gap-x-8 gap-y-3 md:flex-row md:items-center">
        <p className="shrink-0">
          <span className="text-4xl font-bold text-gold">
            {isLoading ? "..." : formattedPrice}
          </span>{" "}
          <span className="text-white/80">
            {currency} · {priceLabel}
          </span>
        </p>
        {extraKm && (
          <p
            role="status"
            className="max-w-xl border-s-2 border-gold ps-4 text-sm leading-relaxed text-white/90"
          >
            {t("extraKm", extraKm)}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          disabled={!canContinue}
          onClick={onNext}
          className="flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-gold px-12 text-lg font-semibold text-night transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-40"
        >
          {t("next")}
          <ArrowRight className="h-5 w-5 rtl:rotate-180" />
        </button>
        <a
          href={whatsappUrl(message)}
          aria-label="WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-gold hover:text-gold"
        >
          <FaWhatsapp className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
}
