"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { format, differenceInCalendarDays } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { Star, ShieldCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { getRoomPrice } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/site";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import type { HotelDetails, RoomOption } from "../hotels/HotelCard";
import { BookingTicket, ticketButtonClass } from "./BookingTicket";

interface MasarBookingSummaryProps {
  hotel: HotelDetails;
  room: RoomOption;
  checkIn: Date | null;
  checkOut: Date | null;
  onConfirm: () => void;
  isSubmitting?: boolean;
  canConfirm?: boolean;
  /** فيه بيانات ناقصة بعد محاولة التأكيد */
  showDetailsHint?: boolean;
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
  showDetailsHint = false,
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

  const dates = [
    { label: t("checkIn"), date: checkIn },
    { label: t("checkOut"), date: checkOut },
  ];

  return (
    <BookingTicket
      media={
        <div className="relative aspect-video">
          <Image
            src={hotel.image}
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 448px"
            className="object-cover"
          />
        </div>
      }
      footer={
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="text-white/80">{t("total")}</span>
            <span className="text-4xl font-bold text-gold">
              {isLoading ? "..." : formattedPrice}{" "}
              <span className="text-base font-normal text-white/80">
                {currency}
              </span>
            </span>
          </div>

          <div>
            <button
              type="button"
              onClick={onConfirm}
              disabled={isSubmitting || !canConfirm}
              className={ticketButtonClass}
            >
              <ShieldCheck className="h-5 w-5" />
              {isSubmitting ? t("confirming") : t("confirmBooking")}
            </button>
            <p role="status" className="mt-3 text-center text-sm text-white/80">
              {canConfirm && !showDetailsHint
                ? t("noChargeYet")
                : t("completeDetails")}
            </p>
          </div>

          <a
            href={whatsappUrl(
              tWhatsApp("hotel", { hotel: hotel.name[locale] }),
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-gold underline-offset-4 hover:underline"
          >
            <FaWhatsapp className="h-4 w-4" />
            {t("contactConcierge")}
          </a>
        </>
      }
    >
      <h2 className="text-2xl leading-snug">{hotel.name[locale]}</h2>
      <div aria-hidden="true" className="mt-1.5 flex gap-1">
        {Array.from({ length: hotel.stars }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold text-gold" />
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4">
        {dates.map(({ label, date }) => (
          <div key={label}>
            <dt className="text-sm text-white/80">{label}</dt>
            <dd className="mt-0.5 text-lg font-bold">
              {date ? format(date, "d MMMM", { locale: dateLocale }) : "—"}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm leading-relaxed text-white/90">
        {t("nightsAndRoom", { nights, room: room.name[locale] })}
        {withBreakfast && ` · ${tHotels("breakfastPriceLabel")}`}
        <span className="block">{tHotels("guestsSummary", guests)}</span>
      </p>
      {roomTooSmall && (
        <p role="alert" className="mt-2 text-sm font-semibold text-red-300">
          {tHotels("roomTooSmall", { max: room.maxGuests })}
        </p>
      )}
    </BookingTicket>
  );
}
