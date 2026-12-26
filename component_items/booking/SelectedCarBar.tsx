"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CarSpecs } from "@/component_items/cars/CarCard";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";

interface SelectedCarBarProps {
  car: CarSpecs;
  price: number;
}

/** السيارة المختارة وسعرها لنوع المشوار الحالي */
export function SelectedCarBar({ car, price }: SelectedCarBarProps) {
  const t = useTranslations("Booking");
  const locale = useContentLocale();
  const { formattedPrice, currency, isLoading } = useConvertedPrice(price);

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3 pe-5">
      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl">
        <Image
          src={car.image}
          alt=""
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{t("selectedCar")}</p>
        <p className="truncate font-bold text-foreground">{car.name[locale]}</p>
      </div>
      <p className="shrink-0 text-lg font-bold text-foreground">
        {isLoading ? "..." : formattedPrice}{" "}
        <span className="text-sm font-normal text-muted-foreground">
          {currency}
        </span>
      </p>
    </div>
  );
}
