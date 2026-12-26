"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { format, differenceInCalendarDays } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { Star, ShieldCheck, MessageCircle } from "lucide-react";
import { getRoomPrice } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import type { HotelDetails, RoomOption } from "../hotels/HotelCard";

interface MasarBookingSummaryProps {
  hotel: HotelDetails;
  room: RoomOption;
  checkIn: Date | null;
  checkOut: Date | null;
  onConfirm: () => void;
  isSubmitting?: boolean;
  canConfirm?: boolean;
  withBreakfast?: boolean;
  guests: { adults: number; children: number };
}

export function MasarBookingSummary({
  hotel,
  room,
  checkIn,
  checkOut,
  onConfirm,
  isSubmitting,
  canConfirm = true,
  withBreakfast = false,
  guests,
}: MasarBookingSummaryProps) {
  const t = useTranslations("Checkout");
  const tHotels = useTranslations("Hotels");
  const tWhatsApp = useTranslations("WhatsApp");
  const locale = useContentLocale();
  const dateLocale = locale === "ar" ? ar : enUS;

  const nights =
    checkIn && checkOut
      ? Math.max(1, differenceInCalendarDays(checkOut, checkIn))
      : 1;
  const roomTooSmall = guests.adults + guests.children > room.maxGuests;
  const totalPrice = getRoomPrice(room, withBreakfast) * nights;
  const { formattedPrice, currency, isLoading } = useConvertedPrice(totalPrice);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      {/* شريط علوي بهوية مسار */}
      <div className="bg-primary px-5 py-2.5">
        <p className="flex items-center gap-1.5 text-xs font-bold text-primary-foreground">
          <ShieldCheck className="h-3.5 w-3.5" />
          {t("masarGuarantee")}
        </p>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
            <Image
              src={hotel.image}
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-foreground">
              {hotel.name[locale]}
            </h3>
            <div className="mt-0.5 flex items-center gap-1">
              {Array.from({ length: hotel.stars }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3 w-3 fill-primary text-primary"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-border p-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{t("checkIn")}</span>
            <span className="font-bold text-foreground">
              {checkIn
                ? format(checkIn, "d MMMM", { locale: dateLocale })
                : "—"}
            </span>
          </div>
          <div className="mt-1.5 flex items-center justify-between text-xs text-muted-foreground">
            <span>{t("checkOut")}</span>
            <span className="font-bold text-foreground">
              {checkOut
                ? format(checkOut, "d MMMM", { locale: dateLocale })
                : "—"}
            </span>
          </div>
          <div className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">
            {t("nightsAndRoom", { nights, room: room.name[locale] })}
            {withBreakfast && ` · ${tHotels("breakfastPriceLabel")}`}
            <span className="mt-1 block">{tHotels("guestsSummary", guests)}</span>
          </div>
          {roomTooSmall && (
            <p role="alert" className="mt-2 text-xs font-semibold text-destructive">
              {tHotels("roomTooSmall", { max: room.maxGuests })}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <span className="text-sm text-muted-foreground">{t("total")}</span>
          <span className="text-2xl font-bold text-foreground">
            {isLoading ? "..." : formattedPrice}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              {currency}
            </span>
          </span>
        </div>

        <Button
          onClick={onConfirm}
          disabled={isSubmitting || !canConfirm}
          className="mt-4 h-12 w-full bg-primary font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
        >
          {isSubmitting ? t("confirming") : t("confirmBooking")}
        </Button>

        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          {canConfirm ? t("noChargeYet") : t("completeDetails")}
        </p>

        <a
          href={whatsappUrl(tWhatsApp("hotel", { hotel: hotel.name[locale] }))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground hover:text-foreground/85"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {t("contactConcierge")}
        </a>
      </div>
    </div>
  );
}
