"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Briefcase, User, Users } from "lucide-react";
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
  /** نفس الصورة من غير خلفية */
  cutout: string;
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
        <Users className="h-4 w-4 shrink-0 text-brand" />
        {t("seatsCount", { count: specs.seats })}
      </span>
      <span className="flex items-center gap-1.5">
        <Briefcase className="h-4 w-4 shrink-0 text-brand" />
        {t("luggageCount", { count: specs.luggage })}
      </span>
      {specs.hasPrivateDriver && (
        <span className="flex items-center gap-1.5">
          <User className="h-4 w-4 shrink-0 text-brand" />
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
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-success/10 text-success transition-colors hover:bg-success/20"
      aria-label="WhatsApp"
    >
      <FaWhatsapp className="h-5 w-5" />
    </a>
  );

  const price =
    quote.total > 0 ? (
      <p className="text-sm text-muted-foreground">
        {isLoading ? (
          <span className="inline-block h-6 w-20 animate-pulse rounded bg-muted" />
        ) : (
          <>
            <span className="text-2xl font-bold text-foreground">
              {formattedPrice}
            </span>{" "}
            {currency}
          </>
        )}
        <span className="block">{priceUnitLabel}</span>
      </p>
    ) : (
      <p className="text-sm text-muted-foreground">{t("priceUnavailable")}</p>
    );

  const specsButton = (
    <button
      type="button"
      onClick={onViewSpecs}
      className="shrink-0 py-2 text-sm font-semibold text-brand underline decoration-gold decoration-2 underline-offset-4 hover:decoration-current"
    >
      {t("viewSpecs")}
    </button>
  );

  const bookButton = (
    <Button
      onClick={onBookNow}
      className="h-12 flex-1 rounded-full px-7 text-base font-semibold"
    >
      {t("bookNow")}
    </Button>
  );

  const category = tFilters(categoryLabelKey[specs.category] ?? "categoryAll");

  // قرص الشمس والطريق، والسيارة واقفة قدامهم
  const scene = (sizes: string) => (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden rounded-3xl bg-secondary"
      >
        <span className="absolute bottom-[14%] left-1/2 aspect-square w-[66%] -translate-x-1/2 rounded-full bg-linear-to-b from-[#f0cf8c] to-gold transition-transform duration-700 ease-out group-hover:-translate-y-3 dark:from-[#b98f45] dark:to-[#7d5a22]" />
        <span className="absolute inset-x-0 bottom-0 h-[20%] bg-night dark:bg-[#05141a]">
          <span className="mt-4 block border-t-2 border-dashed border-gold/60" />
        </span>
      </span>
      <span className="absolute inset-x-[-3%] bottom-[7%] aspect-[1280/751] transition-transform duration-700 ease-out group-hover:scale-105">
        <Image
          src={specs.cutout}
          alt=""
          fill
          sizes={sizes}
          className="object-contain object-bottom"
        />
      </span>
    </>
  );

  if (layout === "list") {
    return (
      <article className="group flex items-center gap-6 border-b border-border py-6 lg:gap-10">
        <div className="relative h-40 w-56 shrink-0 lg:h-48 lg:w-72">
          {scene("300px")}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">{category}</p>
          <h3 className="mt-1 text-2xl leading-snug lg:text-4xl lg:leading-snug">
            <bdi>{specs.name[locale]}</bdi>
          </h3>
          <div className="mt-2">{specTags}</div>
          <div className="mt-1">{specsButton}</div>
        </div>
        <div className="flex shrink-0 flex-col gap-4">
          {price}
          <div className="flex items-center gap-2">
            {bookButton}
            {whatsappButton}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square">
        {scene("(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px")}
        <div className="absolute inset-x-0 top-0 px-3 pt-5 text-center">
          <p className="text-sm font-medium">{category}</p>
          <h3 className="mt-0.5 text-2xl leading-snug text-brand dark:text-white">
            <bdi>{specs.name[locale]}</bdi>
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        {specTags}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          {price}
          {specsButton}
        </div>
        <div className="mt-4 flex items-center gap-2">
          {bookButton}
          {whatsappButton}
        </div>
      </div>
    </article>
  );
}
