"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { notFound, useParams, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useSelector, useDispatch } from "react-redux";
import { differenceInCalendarDays } from "date-fns";
import type { RootState, AppDispatch } from "@/store/store";
import { addBooking, createBookingRef } from "@/store/slices/bookingsSlice";
import { GuestDetailsForm } from "@/component_items/booking/GuestDetailsForm";
import { MasarBookingSummary } from "@/component_items/booking/MasarBookingSummary";
import { useGuestDetails } from "@/hooks/useGuestDetails";
import { getRoomPrice } from "@/lib/pricing";
import {
  cleanGuest,
  focusInvalidGuestField,
  isGuestComplete,
} from "@/lib/guest";
import { mockHotelDetails } from "@/component_items/hotels/mockHotelDetails";

export default function CheckoutPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const hotelId = params.id as string;
  const roomId = searchParams.get("roomId");
  const t = useTranslations("Checkout");

  const dispatch = useDispatch<AppDispatch>();
  const staySearch = useSelector((state: RootState) => state.staySearch);
  const hotel = mockHotelDetails.find((h) => h.id === hotelId);

  const { guest, setGuest, rememberGuest } = useGuestDetails();
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!hotel) notFound();

  const room = hotel.rooms.find((r) => r.id === roomId) ?? hotel.rooms[0];
  const checkIn = staySearch.checkIn ? new Date(staySearch.checkIn) : null;
  const checkOut = staySearch.checkOut ? new Date(staySearch.checkOut) : null;
  const nights =
    checkIn && checkOut
      ? Math.max(1, differenceInCalendarDays(checkOut, checkIn))
      : 1;
  const withBreakfast = searchParams.get("breakfast") === "1";
  const totalPrice = getRoomPrice(room, withBreakfast) * nights;

  const guestsCount = staySearch.adults + staySearch.children;
  const roomTooSmall = guestsCount > room.maxGuests;

  const canConfirm = Boolean(checkIn && checkOut && !roomTooSmall);

  const handleConfirm = () => {
    if (!canConfirm || !staySearch.checkIn || !staySearch.checkOut) return;
    if (!isGuestComplete(guest)) {
      setShowErrors(true);
      focusInvalidGuestField(guest);
      return;
    }
    setIsSubmitting(true);

    const customer = cleanGuest(guest);
    const ref = createBookingRef();
    dispatch(
      addBooking({
        kind: "stay",
        ref,
        createdAt: new Date().toISOString(),
        cancelled: false,
        customer,
        total: totalPrice,
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelImage: hotel.image,
        hotelStars: hotel.stars,
        location: hotel.location,
        roomName: room.name,
        withBreakfast: withBreakfast && room.breakfastPrice !== null,
        freeCancellation: room.freeCancellation,
        checkIn: staySearch.checkIn,
        checkOut: staySearch.checkOut,
        nights,
        adults: staySearch.adults,
        children: staySearch.children,
      }),
    );
    rememberGuest(customer);
    router.replace(`/feature/BookingPage/${ref}?new=1`);
  };

  return (
    <div className="container-page py-8 md:py-12">
      <h1 className="mb-8 text-3xl md:text-5xl rtl:leading-[1.35]">
        {t("pageTitle")}
      </h1>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-8">
        <GuestDetailsForm
          value={guest}
          onChange={setGuest}
          showErrors={showErrors}
        />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <MasarBookingSummary
            hotel={hotel}
            room={room}
            checkIn={checkIn}
            checkOut={checkOut}
            onConfirm={handleConfirm}
            isSubmitting={isSubmitting}
            canConfirm={canConfirm}
            showDetailsHint={showErrors && !isGuestComplete(guest)}
            withBreakfast={withBreakfast}
            guests={{
              adults: staySearch.adults,
              children: staySearch.children,
            }}
          />
        </div>
      </div>
    </div>
  );
}
