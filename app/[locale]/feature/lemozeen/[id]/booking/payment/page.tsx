"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useDispatch, useSelector, useStore } from "react-redux";
import { Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockCars } from "@/data/mockCars";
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
import { cleanGuest, isGuestComplete } from "@/lib/guest";
import { clampHours, getTripQuote } from "@/lib/pricing";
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
      <span className="text-sm font-normal text-muted-foreground">
        {currency}
      </span>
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
    if (!canConfirm || isSubmitting) return;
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
        distanceKm: booking.distanceKm ?? null,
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
    <div className="container-page py-8 md:py-12">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-6">
          <GuestDetailsForm value={guest} onChange={setGuest} />

          <div>
            <p className="mb-2 text-sm font-bold text-foreground/85">
              {t("choosePaymentMethod")}
            </p>
            <PaymentMethodSelector
              value={method}
              onChange={setMethod}
              disabledMethods={CARD_PAYMENT_READY ? [] : ["card"]}
            />
          </div>

          {method === "card" ? (
            <CardPaymentForm value={cardDetails} onChange={setCardDetails} />
          ) : (
            <p className="rounded-xl border border-border bg-muted p-4 text-sm text-muted-foreground">
              {t(method === "wallet" ? "walletInstructions" : "cashInstructions")}
            </p>
          )}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-5 rounded-2xl border border-border bg-card p-5">
            <PromoCodeField
              appliedCode={discount > 0 ? promoCode : null}
              check={checkPromo}
              onChange={setPromoCode}
            />

            <div className="space-y-2 border-t border-border pt-4 text-sm">
              {discount > 0 && (
                <>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>{t("priceBeforeDiscount")}</span>
                    <Price value={price} />
                  </div>
                  <div className="flex items-center justify-between font-semibold text-success">
                    <span>{t("discount")}</span>
                    <Price value={-discount} />
                  </div>
                </>
              )}
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{t("amountDue")}</span>
                <span className="text-xl font-bold text-foreground">
                  <Price value={price - discount} />
                </span>
              </div>
            </div>

            <Button
              onClick={handleConfirm}
              disabled={!canConfirm || isSubmitting}
              className="h-12 w-full gap-2 font-bold disabled:opacity-40"
            >
              <ShieldCheck className="h-4 w-4" />
              {isSubmitting
                ? t("processing")
                : method === "card"
                  ? t("payNow")
                  : tBooking("confirmBooking")}
            </Button>

            <p className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
              {method === "card" && <Lock className="h-3.5 w-3.5 shrink-0" />}
              {!canConfirm
                ? t("completeDetails")
                : method === "card"
                  ? t("securePaymentNote")
                  : t("noChargeNow")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
