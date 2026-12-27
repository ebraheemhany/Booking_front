"use client";

import { useDispatch, useSelector } from "react-redux";
import { useTranslations } from "next-intl";
import { differenceInCalendarDays } from "date-fns";
import { CreditCard, Wallet, MessageCircle } from "lucide-react";
import { DateRangePicker } from "@/component_items/StaySearch/DateRangePicker";
import { GuestsPicker } from "@/component_items/StaySearch/GuestsPicker";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { getRoomPrice } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import type { AppDispatch, RootState } from "@/store/store";
import { setStaySearchData } from "@/store/slices/staySearchSlice";
import {
  roomTypeLabelKey,
  type HotelDetails,
  type RoomOption,
} from "./HotelCard";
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
  const { formattedPrice, currency, isLoading } = useConvertedPrice(price);

  const checkIn = staySearch.checkIn ? new Date(staySearch.checkIn) : null;
  const checkOut = staySearch.checkOut ? new Date(staySearch.checkOut) : null;
  const nights =
    checkIn && checkOut ? differenceInCalendarDays(checkOut, checkIn) : 0;
  const total = useConvertedPrice(price * Math.max(nights, 1));

  const guests = staySearch.adults + staySearch.children;
  const hasRoomyRoom = hotel.rooms.some((room) => room.maxGuests >= guests);
  const roomTooSmall =
    selectedRoom !== undefined && selectedRoom.maxGuests < guests;
  const canProceed = selectedRoom && nights > 0 && !roomTooSmall;

  const handleProceed = () => {
    if (!selectedRoom || !canProceed) return;
    router.push(
      `/feature/stays/${hotel.id}/checkOut?roomId=${selectedRoom.id}${
        withBreakfast ? "&breakfast=1" : ""
      }`,
    );
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h3 className="text-base font-bold text-foreground">{hotel.name[locale]}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        {"★".repeat(hotel.stars)} {t(roomTypeLabelKey[hotel.roomType])}
      </p>

      <div className="mt-3 rounded-xl border border-border">
        <div className="flex">
          <DateRangePicker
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
        <div className="flex border-t border-border">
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
        <p role="alert" className="mt-3 text-xs leading-relaxed text-destructive">
          {t("noRoomFits", { count: guests })}
        </p>
      )}

      <div className="mt-4 border-t border-border pt-4">
        <p className="text-xs text-muted-foreground">{t("startingFrom")}</p>
        <p className="text-2xl font-bold text-foreground">
          {isLoading ? "..." : formattedPrice}{" "}
          <span className="text-sm font-normal text-muted-foreground">
            {currency} / {t("perNight")}
          </span>
        </p>
        {selectedRoom && nights > 1 && (
          <p className="mt-1 text-sm text-muted-foreground">
            {t("nightsCount", { count: nights })}: {total.formattedPrice}{" "}
            {currency}
          </p>
        )}
      </div>

      <Button
        onClick={handleProceed}
        disabled={!canProceed}
        className="mt-4 h-12 w-full bg-primary font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
      >
        {!selectedRoom
          ? t("selectRoomFirst")
          : roomTooSmall
            ? t("roomTooSmall", { max: selectedRoom.maxGuests })
            : nights < 1
              ? tStay("selectDates")
              : t("proceed")}
      </Button>

      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        {t("noChargeYet")}
      </p>

      <div className="mt-4 flex items-center justify-center gap-2 border-t border-border pt-3">
        <CreditCard className="h-4 w-4 text-muted-foreground" />
        <Wallet className="h-4 w-4 text-muted-foreground" />
      </div>
      <a
        href={whatsappUrl(tWhatsApp("hotel", { hotel: hotel.name[locale] }))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-foreground/85"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        {t("contactConcierge")}
      </a>
    </div>
  );
}