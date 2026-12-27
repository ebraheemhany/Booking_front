"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { MapPin, Star } from "lucide-react";
import { useContentLocale } from "@/hooks/useContentLocale";
import { roomTypeLabelKey, type HotelSpecs } from "./HotelCard";

/** الإقامة من ورا الشباك المقوّس، فوق خطوات حجزها */
export function StayStage({
  hotel,
  title,
}: {
  hotel: HotelSpecs;
  title?: string;
}) {
  const t = useTranslations("Hotels");
  const locale = useContentLocale();

  return (
    <section className="overflow-clip bg-linear-to-b from-night to-[#14606d] text-white">
      <div className="container-page grid grid-cols-1 items-end gap-x-8 gap-y-8 pt-8 md:grid-cols-[1fr_22rem] md:pt-10 lg:grid-cols-[1fr_28rem]">
        <div
          className={`md:self-center md:pb-10 ${title ? "max-md:pb-8" : ""}`}
        >
          <p className="flex items-center gap-2 text-white/85">
            <MapPin className="h-4 w-4 text-gold" />
            {title && <bdi>{hotel.name[locale]} ·</bdi>}
            {hotel.location[locale]}
          </p>
          <h1 className="mt-1 text-4xl leading-tight md:text-5xl lg:text-6xl rtl:leading-[1.35]">
            {title ?? <bdi>{hotel.name[locale]}</bdi>}
          </h1>
          {!title && (
            <p className="mt-3 flex items-center gap-3 text-white/85">
              {t(roomTypeLabelKey[hotel.roomType])}
              <span
                role="img"
                aria-label={`${hotel.stars}/5`}
                className="flex gap-1"
              >
                {Array.from({ length: hotel.stars }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </span>
            </p>
          )}
        </div>

        <div
          className={`relative mx-auto aspect-5/4 w-full max-w-96 overflow-hidden rounded-t-full md:max-w-none ${title ? "max-md:hidden" : ""}`}
        >
          <Image
            src={hotel.image}
            alt=""
            fill
            preload
            sizes="(max-width: 768px) 384px, 448px"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-3 bottom-0 rounded-t-full border-2 border-b-0 border-gold/80"
          />
        </div>
      </div>
    </section>
  );
}
