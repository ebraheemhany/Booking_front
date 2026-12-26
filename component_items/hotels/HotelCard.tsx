"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Star, MapPin } from "lucide-react";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";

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

const roomTypeLabelKey: Record<RoomType, string> = {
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
  onView: (id: string) => void;
}

export function HotelCard({ hotel, layout = "grid", onView }: HotelCardProps) {
  const t = useTranslations("Hotels");
  const locale = useContentLocale();
  const { specs } = hotel;

  const { formattedPrice, currency, isLoading } = useConvertedPrice(
    specs.pricePerNight,
  );

  const starsRow = (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: specs.stars }).map((_, i) => (
        <Star key={i} className="h-3 w-3 fill-primary text-primary" />
      ))}
    </div>
  );

  if (layout === "list") {
    return (
      <button
        onClick={() => onView(specs.id)}
        className="flex w-full flex-col gap-3 rounded-2xl border border-border bg-card p-3 text-start transition-colors hover:bg-muted min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-4 min-[400px]:p-4"
      >
        <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-lg min-[400px]:h-20 min-[400px]:w-28">
          <Image
            src={specs.image}
            alt=""
            fill
            sizes="(max-width: 400px) 100vw, 160px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 w-full flex-1 min-[400px]:w-auto">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="truncate text-sm font-bold text-foreground">
              {specs.name[locale]}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground">
              {t(roomTypeLabelKey[specs.roomType])}
            </span>
          </div>
          <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{specs.location[locale]}</span>
          </div>
          <div className="mt-1">{starsRow}</div>
        </div>
        <div className="flex w-full items-center justify-between border-t border-border pt-2 text-end min-[400px]:w-auto min-[400px]:shrink-0 min-[400px]:flex-col min-[400px]:items-end min-[400px]:border-0 min-[400px]:pt-0">
          <p className="text-xs text-muted-foreground">{t("perNight")}</p>
          <p className="whitespace-nowrap text-base font-bold text-foreground">
            {isLoading ? "..." : `${formattedPrice} ${currency}`}
          </p>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={() => onView(specs.id)}
      className="group overflow-hidden rounded-2xl border border-border bg-card text-start transition-shadow hover:shadow-lg hover:shadow-black/5"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden">
        <Image
          src={specs.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute start-3 top-3 rounded-md bg-[#0b1e3d]/85 px-2.5 py-1 text-xs font-semibold text-white">
          {t(roomTypeLabelKey[specs.roomType])}
        </span>
      </div>

      <div className="p-4">
        <h3 className="mb-1 truncate text-base font-bold text-foreground">
          {specs.name[locale]}
        </h3>
        <div className="mb-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {specs.location[locale]}
        </div>
        {starsRow}

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <span className="text-sm text-muted-foreground">{t("perNight")}</span>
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
        </div>
      </div>
    </button>
  );
}
