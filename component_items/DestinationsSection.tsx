"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, Star } from "lucide-react";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { Link } from "@/i18n/navigation";
import type { HotelDetails } from "./hotels/HotelCard";
import { mockHotelDetails } from "./hotels/mockHotelDetails";
import { SectionHeader } from "./SectionHeader";

/** الصفحة الرئيسية بتعرض سبع وجهات، والباقي في صفحة الإقامات */
const FEATURED = [
  "cairo",
  "luxor",
  "aswan",
  "hurghada",
  "giza",
  "alexandria",
  "dahab",
];
const featuredStays = mockHotelDetails.filter(({ locationKey }) =>
  FEATURED.includes(locationKey),
);

interface DestinationPanelProps {
  hotel: HotelDetails;
  active: boolean;
  onActivate: () => void;
}

/** لوح طولي على الشاشات الكبيرة وصف أفقي على الموبايل، والمفتوح بياخد باقي المساحة */
function DestinationPanel({
  hotel,
  active,
  onActivate,
}: DestinationPanelProps) {
  const t = useTranslations("HeroSections");
  const tCommon = useTranslations("Common");
  const tHotels = useTranslations("Hotels");
  const locale = useContentLocale();
  const { formattedPrice, currency } = useConvertedPrice(hotel.pricePerNight);
  const place = hotel.location[locale];

  return (
    <li
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onActivate();
      }}
      className={`group relative min-h-14 min-w-0 basis-0 overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:rounded-3xl ${
        active ? "grow-[7] lg:grow-[9]" : "grow"
      }`}
    >
      {/* مقاس الصورة ثابت، فاللوح بيكشفها من غير ما تتمط */}
      <span className="absolute inset-x-0 top-1/2 h-96 -translate-y-1/2 lg:h-full">
        <Image
          src={hotel.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 60rem"
          className="object-cover"
        />
      </span>
      <span
        className={`absolute inset-0 bg-night/65 transition-opacity duration-500 group-hover:opacity-40 ${
          active ? "opacity-0 group-hover:opacity-0" : ""
        }`}
      />
      <span
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-500 ${
          active ? "" : "opacity-0"
        }`}
      />

      <button
        type="button"
        aria-expanded={active}
        onClick={onActivate}
        className={`absolute inset-0 flex items-center px-5 font-heading text-xl font-semibold text-white transition-opacity duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold lg:items-end lg:justify-center lg:px-0 lg:pb-8 lg:text-2xl ${
          active ? "opacity-0" : "delay-200"
        }`}
      >
        <span className="whitespace-nowrap lg:[writing-mode:vertical-rl] ltr:lg:rotate-180">
          {place}
        </span>
      </button>

      <div
        inert={!active}
        className={`absolute bottom-0 start-0 w-[calc(100vw-2rem)] max-w-xl p-6 text-white transition-[opacity,translate] duration-500 lg:w-[34rem] lg:p-10 ${
          active ? "delay-200" : "translate-y-4 opacity-0"
        }`}
      >
        <h3 className="text-4xl leading-tight rtl:leading-[1.35] lg:text-6xl lg:leading-tight">
          {place}
        </h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 lg:text-lg">
          <bdi>{hotel.name[locale]}</bdi>
          <span className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
            {hotel.stars}
          </span>
        </p>
        <p className="mt-2 hidden text-white/80 lg:block">
          {hotel.amenities
            .slice(0, 3)
            .map((amenity) => tHotels(`amenity_${amenity}`))
            .join(" · ")}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
          <Link
            href={`/feature/stays/${hotel.id}`}
            className="flex h-12 items-center gap-2 rounded-full bg-gold px-6 font-semibold text-night transition-colors after:absolute after:inset-0 hover:bg-white"
          >
            {t("stays.offerCommon.ctaLabel")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
          <p className="text-sm text-white/90">
            {tCommon("from")}{" "}
            <span className="text-xl font-bold text-white lg:text-2xl">
              {formattedPrice}
            </span>{" "}
            {currency} / {t("stays.offerCommon.priceUnit")}
          </p>
        </div>
      </div>
    </li>
  );
}

export function DestinationsSection() {
  const t = useTranslations("HeroSections");
  const tStays = useTranslations("StaySearch");
  const [activeId, setActiveId] = useState("5");

  return (
    <section className="bg-night py-20 text-white [--muted-foreground:rgb(255_255_255/0.75)] md:py-28">
      <div className="container-page">
        <SectionHeader
          title={tStays("popularDestinations")}
          description={t("stays.description")}
          action={
            <Link
              href="/feature/stays"
              className="flex h-12 items-center rounded-full border border-gold px-7 font-semibold text-gold transition-colors hover:bg-gold hover:text-night"
            >
              {t("stays.cta")}
            </Link>
          }
        />
        <ul className="flex h-[47rem] flex-col gap-2 lg:h-[38rem] lg:flex-row lg:gap-3">
          {featuredStays.map((hotel) => (
            <DestinationPanel
              key={hotel.id}
              hotel={hotel}
              active={hotel.id === activeId}
              onActivate={() => setActiveId(hotel.id)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
