"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/site";

export type RoomType =
  | "hotel"
  | "apartment"
  | "studio"
  | "villa"
  | "resort"
  | "chalet";

export interface RoomOption {
  id: string;
  name: { ar: string; en: string };
  sizeSqm: number;
  bedType: { ar: string; en: string };
  maxGuests: number;
  basePrice: number;
  breakfastPrice: number | null; // null لو مفيش خيار إفطار
  freeCancellation: boolean;
}

export interface HotelDetails extends HotelSpecs {
  images: string[]; // أول صورة = الغلاف
  rooms: RoomOption[];
  facilities: string[]; // نفس مفاتيح amenities
}
export interface HotelSpecs {
  id: string;
  name: { ar: string; en: string };
  location: { ar: string; en: string };
  /** نفس مفاتيح popularDestinations */
  locationKey: string;
  roomType: RoomType;
  stars: number; // 1 إلى 5
  image: string;
  amenities: string[]; // مفاتيح زي "luggageRoom", "breakfast" ...
  pricePerNight: number;
}

export interface HotelCardData {
  specs: HotelSpecs;
}

export const roomTypeLabelKey: Record<RoomType, string> = {
  hotel: "roomTypeHotel",
  apartment: "roomTypeApartment",
  studio: "roomTypeStudio",
  villa: "roomTypeVilla",
  resort: "roomTypeResort",
  chalet: "roomTypeChalet",
};

interface HotelCardProps {
  hotel: HotelCardData;
  layout?: "grid" | "list";
}

export function HotelCard({ hotel, layout = "grid" }: HotelCardProps) {
  const t = useTranslations("Hotels");
  const locale = useContentLocale();
  const { specs } = hotel;
  const { formattedPrice, currency, isLoading } = useConvertedPrice(
    specs.pricePerNight,
  );
  const isList = layout === "list";
  const amenities = specs.amenities
    .slice(0, 3)
    .map((amenity) => t(`amenity_${amenity}`))
    .join(" · ");

  const stars = (
    <span
      role="img"
      aria-label={`${specs.stars}/5`}
      className="flex shrink-0 items-center gap-0.5"
    >
      {Array.from({ length: specs.stars }, (_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
      ))}
    </span>
  );

  const price = (
    <p className="text-sm text-muted-foreground">
      {isLoading ? (
        <span className="inline-block h-6 w-20 animate-pulse rounded bg-muted" />
      ) : (
        <>
          <span className="text-2xl font-bold text-foreground">
            {formattedPrice}
          </span>{" "}
          {currency} {t("perNight")}
        </>
      )}
    </p>
  );

  const arrow = (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold text-brand transition-colors duration-300 group-hover:bg-gold group-hover:text-night">
      <ArrowRight className="h-5 w-5 rtl:rotate-180" />
    </span>
  );

  if (isList) {
    return (
      <Link
        href={`/feature/stays/${specs.id}`}
        className="group flex items-center gap-6 border-b border-border py-6 lg:gap-10"
      >
        <span className="relative h-40 w-56 shrink-0 overflow-hidden rounded-s-full rounded-e-2xl lg:h-44 lg:w-80">
          <Image
            src={specs.image}
            alt=""
            fill
            sizes="320px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-3xl leading-snug lg:text-4xl lg:leading-snug">
            {specs.location[locale]}
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <bdi>{specs.name[locale]}</bdi>
            {stars}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(roomTypeLabelKey[specs.roomType])} · {amenities}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-4 text-end">
          {price}
          {arrow}
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/feature/stays/${specs.id}`}
      className="group flex flex-col rounded-t-full focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold"
    >
      {/* شباك مقوّس بيطل على المكان */}
      <div className="relative aspect-4/5 overflow-hidden rounded-t-full rounded-b-2xl bg-muted">
        <Image
          src={specs.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <span className="absolute inset-0 bg-linear-to-t from-night/70 via-transparent to-transparent" />
        <span className="absolute inset-3 rounded-t-full rounded-b-lg border-2 border-white/45 transition-all duration-500 group-hover:inset-2 group-hover:border-gold" />
        <span className="absolute inset-x-0 bottom-7 text-center font-semibold text-white">
          {t(roomTypeLabelKey[specs.roomType])}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-3xl leading-snug">{specs.location[locale]}</h3>
        <p className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <bdi>{specs.name[locale]}</bdi>
          {stars}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {amenities}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {price}
          {arrow}
        </div>
      </div>
    </Link>
  );
}

/** آخر شباك في الصف: كلّم الكونسيرج يختار معاك */
export function ConciergeCard() {
  const t = useTranslations("Hotels");
  const tWhatsApp = useTranslations("WhatsApp");

  return (
    <a
      href={whatsappUrl(tWhatsApp("general"))}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex aspect-4/5 flex-col items-center justify-center overflow-hidden rounded-t-full rounded-b-2xl bg-night px-10 text-center text-white focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold dark:bg-card"
    >
      <span className="absolute inset-3 rounded-t-full rounded-b-lg border-2 border-gold/50 transition-all duration-500 group-hover:inset-2 group-hover:border-gold" />
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-night transition-transform duration-500 group-hover:scale-110">
        <FaWhatsapp className="h-8 w-8" />
      </span>
      <span className="mt-6 font-heading text-2xl leading-snug font-semibold text-balance">
        {t("contactConcierge")}
      </span>
    </a>
  );
}
