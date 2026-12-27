"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Briefcase, Users, User, Tag, Check, TrendingUp } from "lucide-react";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { useTripPriceLabel } from "@/hooks/useTripPriceLabel";
import type { TripQuote } from "@/lib/pricing";
import type { CarSpecs } from "./CarCard";

const categoryLabelKey: Record<string, string> = {
  comfort: "categoryComfort",
  vip: "categoryVip",
  standard: "categoryStandard",
  family: "categoryFamily",
};

interface CarDetailsViewProps {
  specs: CarSpecs;
  quote: TripQuote;
  images: string[];
  description: string;
  bookingsCount?: number;
  isMostRequested?: boolean;
  onBookNow: () => void;
}

export function CarDetailsView({
  specs,
  quote,
  images,
  description,
  bookingsCount = 0,
  isMostRequested,
  onBookNow,
}: CarDetailsViewProps) {
  const t = useTranslations("CarDetails");
  const tFilters = useTranslations("Filters");
  const tCommon = useTranslations("Common");
  const locale = useContentLocale();
  const [activeImage, setActiveImage] = useState(0);

  const { formattedPrice, currency, isLoading } = useConvertedPrice(
    quote.total,
  );
  const priceLabel = useTripPriceLabel()(quote);

  return (
    <div className=" flex flex-col gap-3">
      {/* اسم السيارة */}
      <div className="">
        <h1 className="text-2xl font-bold text-foreground">{specs.name[locale]}</h1>
        <p className="text-sm text-muted-foreground">
          {tFilters(categoryLabelKey[specs.category] ?? "categoryAll")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
        {/* العمود الأيمن — البطاقة الجانبية */}
        <div className="order-2 h-fit space-y-4 rounded-2xl border border-border bg-card p-5 lg:order-1">
          {/* السعر */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-baseline gap-1.5">
                {isLoading ? (
                  <span className="inline-block h-8 w-24 animate-pulse rounded bg-muted" />
                ) : (
                  <>
                    <span className="text-3xl font-bold text-foreground">
                      {formattedPrice}
                    </span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {currency}
                    </span>
                  </>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {priceLabel}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{t("startingFrom")}</span>
          </div>

          {bookingsCount > 0 && (
            <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5 text-brand" />
              {t("bookedCount", { count: bookingsCount })}
            </div>
          )}

          <div className="h-px bg-muted" />

          {/* المواصفات */}
          <div>
            <p className="mb-3 text-xs text-muted-foreground">{t("specs")}</p>

            <div className="mb-3 grid grid-cols-2 gap-2">
              <div className="flex flex-col items-center gap-1 rounded-xl border border-border py-3">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-bold text-foreground">
                  {specs.luggage}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {t("luggage")}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-xl border border-border py-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-bold text-foreground">
                  {specs.seats}
                </span>
                <span className="text-[11px] text-muted-foreground">{t("seats")}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <User className="h-3.5 w-3.5" />
                  {t("driver")}
                </span>
                <span className="font-bold text-foreground">
                  {specs.hasPrivateDriver
                    ? t("driverIncluded")
                    : t("driverNotIncluded")}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Tag className="h-3.5 w-3.5" />
                  {t("category")}
                </span>
                <span className="font-bold text-foreground">
                  {tFilters(categoryLabelKey[specs.category] ?? "categoryAll")}
                </span>
              </div>
            </div>
          </div>

          <div className="h-px bg-muted" />

          <button
            type="button"
            onClick={onBookNow}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Check className="h-4 w-4" />
            {t("bookThisCar")}
          </button>
        </div>

        {/* العمود الأيسر — الصور والوصف */}
        <div className="order-1 space-y-4 lg:order-2">
          {/* الصورة الرئيسية */}
          <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-border md:h-96">
            <Image
              src={images[activeImage]}
              alt={specs.name[locale]}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 850px"
              className="object-cover"
            />
            {isMostRequested && (
              <span className="absolute start-4 top-4 rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                {t("mostRequested")}
              </span>
            )}
          </div>

          {/* صور مصغرة (thumbnails) لو فيه أكتر من صورة */}
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  aria-label={tCommon("showPhoto", { number: i + 1 })}
                  aria-pressed={activeImage === i}
                  onClick={() => setActiveImage(i)}
                  className={`relative h-11 w-15 sm:h-16 sm:w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                    activeImage === i
                      ? "border-primary"
                      : "border-transparent"
                  }`}
                >
                  <Image
                    src={img}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <p className="text-sm text-muted-foreground">
            {locale === "ar"
              ? "صورة توضيحية للموديل. قد يختلف اللون وسنة الصنع."
              : "Photo shows the model. Colour and year may differ."}
          </p>

          {/* الوصف */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="mb-3 text-xs font-bold text-muted-foreground">{t("note")}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
