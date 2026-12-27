"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useDispatch, useSelector, useStore } from "react-redux";
import { Lock, ShieldCheck } from "lucide-react";
import { mockCars } from "@/data/mockCars";
import { BookingCarStage } from "@/component_items/booking/BookingCarStage";
import {
  BookingTicket,
  ticketButtonClass,
} from "@/component_items/booking/BookingTicket";
import { TripTicketDetails } from "@/component_items/booking/TripTicketDetails";
import {
  CardPaymentForm,
  type CardDetails,
} from "@/component_items/booking/CardPaymentForm";
import { GuestDetailsForm } from "@/component_items/booking/GuestDetailsForm";
import {
  PaymentMethodSelector,
  type PaymentMethod,
} from "@/component_items/booking/PaymentMethodSelector";
import { PromoCodeField } from "@/component_items/booking/PromoCodeField";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { useGuestDetails } from "@/hooks/useGuestDetails";
import { Link, useRouter } from "@/i18n/navigation";
import {
  cleanGuest,
  focusInvalidGuestField,
  isGuestComplete,
} from "@/lib/guest";
import { clampHours, getExtraKm, getTripQuote } from "@/lib/pricing";
import { applyPromo } from "@/lib/promo";
import { CARD_PAYMENT_READY } from "@/lib/site";
import { clearBookingData } from "@/store/slices/bookingSlice";
import { addBooking, createBookingRef } from "@/store/slices/bookingsSlice";
import type { AppDispatch, RootState } from "@/store/store";

function Price({ value }: { value: number }) {
  const locale = useLocale();
  const { formattedPrice, currency, isLoading } = useConvertedPrice(
    Math.abs(value),
  );
  return (
    <span dir={locale === "ar" ? "rtl" : "ltr"}>
      {value < 0 && "− "}
      {isLoading ? "..." : formattedPrice}{" "}
      <span className="text-base font-normal text-white/80">{currency}</span>
    </span>
  );
}

export default function PaymentPage() {
  const t = useTranslations("Payment");
  const tBooking = useTranslations("Booking");
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const store = useStore<RootState>();
  // نسخة ثابتة: بيانات الحجز بتتمسح من الـ store أول ما الحجز يتسجّل
  const [booking] = useState(() => store.getState().booking);
  const savedBookings = useSelector((state: RootState) => state.bookings.items);
  const { guest, setGuest, rememberGuest } = useGuestDetails();

  const [method, setMethod] = useState<PaymentMethod>(
    CARD_PAYMENT_READY ? "card" : "cash",
  );
  const [cardDetails, setCardDetails] = useState<CardDetails>({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
  });
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { selectedCar, tripType, pickup, dropoff, date, time } = booking;
  // السعر من القائمة الحالية، مش من نسخة قديمة محفوظة على الجهاز
  const car =
    mockCars.find(({ specs }) => specs.id === selectedCar?.specs.id) ??
    selectedCar;

  if (!car || !tripType || !pickup || !dropoff || !date || !time) {
    return (
      <div className="container-page py-20 text-center">
        <p className="text-muted-foreground">{tBooking("noBookingData")}</p>
        <Link
          href="/feature/lemozeen"
          className="mt-4 inline-block text-sm font-bold text-brand hover:underline"
        >
          {tBooking("back")}
        </Link>
      </div>
    );
  }

  const source = booking.source === "fastTrack" ? "fastTrack" : "lemozeen";
  const { total: price, hours } = getTripQuote(car, {
    tripType,
    pointA: pickup,
    pointB: dropoff,
    hours: clampHours(booking.hours),
  });
  const distanceKm = booking.distanceKm ?? null;
  const extraKm = getExtraKm(
    car,
    { tripType, pointA: pickup, pointB: dropoff },
    distanceKm,
  );
  const checkPromo = (code: string) =>
    applyPromo(code, price, source, savedBookings);
  const promo = promoCode ? checkPromo(promoCode) : null;
  const discount = promo?.ok ? promo.discount : 0;

  const isCardValid =
    method !== "card" ||
    (cardDetails.number.replace(/\D/g, "").length >= 15 &&
      cardDetails.name.trim().length > 0 &&
      /^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry) &&
      /^\d{3,4}$/.test(cardDetails.cvc));
  const canConfirm = isGuestComplete(guest) && isCardValid;

  const handleConfirm = () => {
    if (isSubmitting) return;
    if (!canConfirm) {
      setShowErrors(true);
      focusInvalidGuestField(guest);
      return;
    }
    setIsSubmitting(true);
    // لما بوابة الدفع تتوصل: نادِها هنا لو method === "card" وكمّل بعد نجاحها بس.
    // بيانات البطاقة ماتتحفظش وماتتبعتش لسيرفرك، استخدم حقول البوابة نفسها.

    const customer = cleanGuest(guest);
    const ref = createBookingRef();
    dispatch(
      addBooking({
        kind: "trip",
        ref,
        createdAt: new Date().toISOString(),
        cancelled: false,
        customer,
        total: price - discount,
        source,
        tripType,
        pickup,
        dropoff,
        date,
        time,
        passengers: booking.passengers ?? 1,
        luggage: booking.luggage ?? 0,
        hours,
        distanceKm,
        carId: car.specs.id,
        carName: car.specs.name,
        carImage: car.specs.image,
        paymentMethod: method,
        promoCode: discount > 0 ? promoCode : null,
        discount,
      }),
    );
    rememberGuest(customer);
    dispatch(clearBookingData());
    router.replace(`/feature/BookingPage/${ref}?new=1`);
  };

  return (
    <>
      <BookingCarStage
        car={car.specs}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <div className="container-page grid grid-cols-1 gap-5 py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-8">
        <div className="min-w-0 space-y-5">
          <GuestDetailsForm
            value={guest}
            onChange={setGuest}
            showErrors={showErrors}
          />

          <section className="rounded-3xl border border-border bg-card p-4 sm:p-6">
            <h2 className="mb-5 text-2xl">{t("choosePaymentMethod")}</h2>
            <PaymentMethodSelector
              value={method}
              onChange={setMethod}
              disabledMethods={CARD_PAYMENT_READY ? [] : ["card"]}
            />
            <div className="mt-4">
              {method === "card" ? (
                <CardPaymentForm
                  value={cardDetails}
                  onChange={setCardDetails}
                />
              ) : (
                <p className="text-muted-foreground">
                  {t(
                    method === "wallet"
                      ? "walletInstructions"
                      : "cashInstructions",
                  )}
                </p>
              )}
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <BookingTicket
            footer={
              <>
                <PromoCodeField
                  appliedCode={discount > 0 ? promoCode : null}
                  check={checkPromo}
                  onChange={setPromoCode}
                />

                <div className="space-y-2">
                  {discount > 0 && (
                    <>
                      <div className="flex items-center justify-between text-white/80">
                        <span>{t("priceBeforeDiscount")}</span>
                        <Price value={price} />
                      </div>
                      <div className="flex items-center justify-between font-semibold text-gold">
                        <span>{t("discount")}</span>
                        <Price value={-discount} />
                      </div>
                    </>
                  )}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="text-white/80">{t("amountDue")}</span>
                    <span className="text-4xl font-bold text-gold">
                      <Price value={price - discount} />
                    </span>
                  </div>
                  {extraKm && (
                    <p className="border-s-2 border-gold ps-4 text-sm leading-relaxed text-white/90">
                      {tBooking("extraKm", extraKm)}
                    </p>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleConfirm}
                    disabled={isSubmitting}
                    className={ticketButtonClass}
                  >
                    <ShieldCheck className="h-5 w-5" />
                    {isSubmitting
                      ? t("processing")
                      : method === "card"
                        ? t("payNow")
                        : tBooking("confirmBooking")}
                  </button>
                  <p
                    role="status"
                    className="mt-3 flex items-center justify-center gap-2 text-center text-sm text-white/80"
                  >
                    {method === "card" && <Lock className="h-4 w-4 shrink-0" />}
                    {showErrors && !canConfirm
                      ? t("completeDetails")
                      : method === "card"
                        ? t("securePaymentNote")
                        : t("noChargeNow")}
                  </p>
                </div>
              </>
            }
          >
            <TripTicketDetails
              car={car}
              tripType={tripType}
              from={pickup.address}
              to={dropoff.address}
              date={date}
              time={time}
              passengers={booking.passengers ?? 1}
              luggage={booking.luggage ?? 0}
              hours={hours}
              distanceKm={distanceKm}
            />
          </BookingTicket>
        </div>
      </div>
    </>
  );
}
