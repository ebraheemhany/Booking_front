"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslations } from "next-intl";
import { differenceInCalendarDays } from "date-fns";
import { FaWhatsapp } from "react-icons/fa6";
import {
  BookingTicket,
  ticketButtonClass,
} from "@/component_items/booking/BookingTicket";
import { DateRangePicker } from "@/component_items/StaySearch/DateRangePicker";
import { GuestsPicker } from "@/component_items/StaySearch/GuestsPicker";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { getRoomPrice } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/site";
import type { AppDispatch, RootState } from "@/store/store";
import { setStaySearchData } from "@/store/slices/staySearchSlice";
import type { HotelDetails, RoomOption } from "./HotelCard";
import { useRouter } from "@/i18n/navigation";

interface HotelBookingCardProps {
  hotel: HotelDetails;
  selectedRoom?: RoomOption;
  withBreakfast?: boolean;
}

export function HotelBookingCard({
  hotel,
  selectedRoom,
  withBreakfast = false,
}: HotelBookingCardProps) {
  const t = useTranslations("Hotels");
  const tStay = useTranslations("StaySearch");
  const tWhatsApp = useTranslations("WhatsApp");
  const dispatch = useDispatch<AppDispatch>();
  const locale = useContentLocale();
  const router = useRouter();
  const staySearch = useSelector((state: RootState) => state.staySearch);

  const price = selectedRoom
    ? getRoomPrice(selectedRoom, withBreakfast)
    : hotel.pricePerNight;
  const perNight = useConvertedPrice(price);
  const [datesOpen, setDatesOpen] = useState(false);

  const checkIn = staySearch.checkIn ? new Date(staySearch.checkIn) : null;
  const checkOut = staySearch.checkOut ? new Date(staySearch.checkOut) : null;
  const nights =
    checkIn && checkOut ? differenceInCalendarDays(checkOut, checkIn) : 0;
  const total = useConvertedPrice(price * Math.max(nights, 1));

  const guests = staySearch.adults + staySearch.children;
  const hasRoomyRoom = hotel.rooms.some((room) => room.maxGuests >= guests);
  const roomTooSmall =
    selectedRoom !== undefined && selectedRoom.maxGuests < guests;

  const handleProceed = () => {
    if (!selectedRoom || roomTooSmall) return;
    if (nights < 1) {
      setDatesOpen(true);
      return;
    }
    router.push(
      `/feature/stays/${hotel.id}/checkOut?roomId=${selectedRoom.id}${
        withBreakfast ? "&breakfast=1" : ""
      }`,
    );
  };

  return (
    <BookingTicket
      footer={
        <>
          <div>
            <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-white/80">
              {t(nights > 0 ? "nightsCount" : "perNight", { count: nights })}
              <span>
                <span className="text-4xl font-bold text-gold">
                  {total.isLoading ? "..." : total.formattedPrice}
                </span>{" "}
                {total.currency}
              </span>
            </p>
            {nights > 1 && (
              <p className="mt-1 text-end text-sm text-white/80">
                {perNight.formattedPrice} {perNight.currency} {t("perNight")}
              </p>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={handleProceed}
              disabled={!selectedRoom || roomTooSmall}
              className={ticketButtonClass}
            >
              {!selectedRoom
                ? t("selectRoomFirst")
                : roomTooSmall
                  ? t("roomTooSmall", { max: selectedRoom.maxGuests })
                  : nights < 1
                    ? tStay("selectDates")
                    : t("proceed")}
            </button>
            <p className="mt-3 text-center text-sm text-white/80">
              {t("noChargeYet")}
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
      <h2 className="text-2xl leading-snug">
        {selectedRoom?.name[locale] ?? hotel.name[locale]}
      </h2>
      {selectedRoom && (
        <p className="mt-1 text-white/80">
          {t(withBreakfast ? "breakfastPriceLabel" : "basePriceLabel")}
        </p>
      )}

      <div className="mt-5 divide-y divide-border overflow-hidden rounded-2xl bg-background text-foreground *:flex *:min-h-16">
        <div>
          <DateRangePicker
            open={datesOpen}
            onOpenChange={setDatesOpen}
            value={{ checkIn, checkOut }}
            onChange={(dates) =>
              dispatch(
                setStaySearchData({
                  checkIn: dates.checkIn?.toISOString() ?? null,
                  checkOut: dates.checkOut?.toISOString() ?? null,
                }),
              )
            }
          />
        </div>
        <div>
          <GuestsPicker
            value={{
              adults: staySearch.adults,
              children: staySearch.children,
            }}
            onChange={(guests) => dispatch(setStaySearchData(guests))}
          />
        </div>
      </div>

      {/* مفيش غرفة واحدة تكفي: محتاجين أكتر من غرفة */}
      {!hasRoomyRoom && (
        <p role="alert" className="mt-3 text-sm leading-relaxed text-red-300">
          {t("noRoomFits", { count: guests })}
        </p>
      )}
    </BookingTicket>
  );
}
