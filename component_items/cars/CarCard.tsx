"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { List, Users, Briefcase, User } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import type { TripType } from "@/component_items/booking/TripDetailsStep";
import { whatsappUrl } from "@/lib/site";
import { tripTypeLabelKey } from "@/lib/trip";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { useTripPriceLabel } from "@/hooks/useTripPriceLabel";
import type { TripQuote } from "@/lib/pricing";

export interface TripPricing {
  price: number;
}

/** المشوار الخاص بيتحسب بالساعة */
export interface HourlyPricing {
  perHour: number;
  kmIncluded: number;
}

export interface CarSpecs {
  id: string;
  name: { ar: string; en: string };
  category: string;
  image: string;
  seats: number;
  luggage: number;
  hasPrivateDriver: boolean;
  wheelchairAccessible: boolean;
}

export interface CarPricing {
  arrival?: TripPricing;
  departure?: TripPricing;
  private?: HourlyPricing;
  dailyRental?: TripPricing;
}

export interface CarCardData {
  specs: CarSpecs;
  pricing: CarPricing;
}

interface CarCardProps {
  car: CarCardData;
  tripType: TripType;
  quote: TripQuote;
  layout?: "grid" | "list";
  onViewSpecs: () => void;
  onBookNow: () => void;
}

const categoryLabelKey: Record<string, string> = {
  comfort: "categoryComfort",
  vip: "categoryVip",
  standard: "categoryStandard",
  family: "categoryFamily",
};

export function CarCard({
  car,
  tripType,
  quote,
  layout = "grid",
  onViewSpecs,
  onBookNow,
}: CarCardProps) {
  const t = useTranslations("CarCard");
  const tFilters = useTranslations("Filters");
  const tBooking = useTranslations("Booking");
  const tWhatsApp = useTranslations("WhatsApp");
  const locale = useContentLocale();
  const { specs } = car;
  const { formattedPrice, currency, isLoading } = useConvertedPrice(
    quote.total,
  );
  const priceUnitLabel = useTripPriceLabel()(quote);

  const specTags = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <Users className="h-4 w-4 text-brand" />
        {t("seatsCount", { count: specs.seats })}
      </span>
      <span className="flex items-center gap-1.5">
        <Briefcase className="h-4 w-4 text-brand" />
        {t("luggageCount", { count: specs.luggage })}
      </span>
      {specs.hasPrivateDriver && (
        <span className="flex items-center gap-1.5">
          <User className="h-4 w-4 text-brand" />
          {t("privateDriver")}
        </span>
      )}
    </div>
  );

  const whatsappButton = (
    <a
      href={whatsappUrl(
        tWhatsApp("car", {
          car: specs.name[locale],
          trip: tBooking(tripTypeLabelKey[tripType]),
        }),
      )}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success transition-colors hover:bg-success/20"
      aria-label="WhatsApp"
    >
      <FaWhatsapp className="h-5 w-5" />
    </a>
  );

  // ── شكل الـ List (أفقي) — زي الصورة ──
  if (layout === "list") {
    return (
      <div className="flex items-center gap-5 rounded-2xl border border-border bg-card p-4">
        {/* الاسم + المواصفات + زرار المواصفات */}
        <div className="flex flex-1 flex-col gap-2">
          <div>
            <span className="text-base font-bold text-foreground">
              {specs.name[locale]}
            </span>
            <span className="ms-2 text-xs text-muted-foreground">
              {tFilters(categoryLabelKey[specs.category] ?? "categoryAll")}
            </span>
          </div>
          {specTags}
        </div>

        <button
          onClick={onViewSpecs}
          className="flex hidden shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-2.5 text-sm transition-colors hover:bg-muted lg:flex"
        >
          <List className="h-3.5 w-3.5" />
          {t("viewSpecs")}
        </button>

        <div className="shrink-0 text-end">
          <p className="text-lg font-bold">
            {quote.total > 0 && !isLoading ? formattedPrice : "—"}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              {currency}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">{priceUnitLabel}</p>
        </div>

        <Button
          onClick={onBookNow}
          className="h-11 shrink-0 px-5 font-bold"
        >
          {t("bookNow")}
        </Button>

        {/* الصورة */}
        <div className="relative -order-1 h-24 w-36 shrink-0 overflow-hidden rounded-lg">
          <Image
            src={specs.image}
            alt=""
            fill
            sizes="160px"
            className="object-cover"
          />
        </div>
      </div>
    );
  }

  // ── شكل الـ Grid (عمودي) — الأصلي ──
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-black/5">
      <div className="relative aspect-16/10 w-full overflow-hidden">
        <Image
          src={specs.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute start-3 top-3 rounded-md bg-[#0b1e3d]/85 px-2.5 py-1 text-xs font-semibold text-white">
          {tFilters(categoryLabelKey[specs.category] ?? "categoryAll")}
        </span>

        <button
          onClick={onViewSpecs}
          className="absolute bottom-3 end-3 flex h-9 items-center gap-1.5 rounded-lg bg-[#0b1e3d]/85 px-3 text-xs font-medium text-white transition-colors hover:bg-[#0b1e3d]"
        >
          <List className="h-3.5 w-3.5" />
          {t("viewSpecs")}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-3 text-lg font-bold text-foreground">
          {specs.name[locale]}
        </h3>

        <div className="mb-4">{specTags}</div>

        <div className="mb-4 mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          {quote.total > 0 ? (
            <>
              <span className="text-sm text-muted-foreground">{priceUnitLabel}</span>
              <span className="text-lg font-bold text-foreground">
                {isLoading ? (
                  <span className="inline-block h-5 w-16 animate-pulse rounded bg-muted" />
                ) : (
                  <>
                    {formattedPrice}{" "}
                    <span className="text-sm font-normal text-muted-foreground">
                      {currency}
                    </span>
                  </>
                )}
              </span>
            </>
          ) : (
            <span className="text-xs text-muted-foreground">
              {t("priceUnavailable")}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {whatsappButton}
          <Button
            onClick={onBookNow}
            className="h-11 flex-1 font-bold"
          >
            {t("bookNow")}
          </Button>
        </div>
      </div>
    </div>
  );
}
