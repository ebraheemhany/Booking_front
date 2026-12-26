import { useLocale, useTranslations } from "next-intl";
import { useContentLocale } from "@/hooks/useContentLocale";
import { formatDate, formatTime } from "@/lib/format";
import { formatPhone } from "@/lib/guest";
import { whatsappUrl } from "@/lib/site";
import { tripTypeLabelKey } from "@/lib/trip";
import type { SavedBooking } from "@/store/slices/bookingsSlice";

interface Field {
  label: string;
  value: string;
}

export interface BookingText {
  /** "ليموزين · مشوار الوصول" أو "إقامات" */
  service: string;
  /** اسم السيارة أو الفندق */
  name: string;
  image: string;
  from: Field;
  to: Field;
  facts: Field[];
  whatsappHref: string;
}

/** نصوص الحجز بلغة المستخدم، مشتركة بين القائمة وصفحة التفاصيل ورسالة واتساب */
export function useBookingFormatter(): (booking: SavedBooking) => BookingText {
  const t = useTranslations("Bookings");
  const tNav = useTranslations("Nav");
  const tBooking = useTranslations("Booking");
  const tCheckout = useTranslations("Checkout");
  const tHotels = useTranslations("Hotels");
  const tPayment = useTranslations("Payment");
  const tWhatsApp = useTranslations("WhatsApp");
  const locale = useLocale();
  const contentLocale = useContentLocale();

  return (booking) => {
    const text: Omit<BookingText, "whatsappHref"> =
      booking.kind === "trip"
        ? {
            service: `${tNav(
              booking.source === "fastTrack" ? "fastTrack" : "limousine",
            )} · ${tBooking(tripTypeLabelKey[booking.tripType])}`,
            name: booking.carName[contentLocale],
            image: booking.carImage,
            from: { label: t("from"), value: booking.pickup.address },
            to: { label: t("to"), value: booking.dropoff.address },
            facts: [
              {
                label: t("date"),
                value: formatDate(new Date(booking.date), locale),
              },
              { label: t("time"), value: formatTime(booking.time, locale) },
              ...(booking.hours
                ? [
                    {
                      label: tBooking("hours"),
                      value: tBooking("hoursCount", { count: booking.hours }),
                    },
                  ]
                : []),
              {
                label: tBooking("passengers"),
                value: tBooking("passengersCount", {
                  count: booking.passengers,
                }),
              },
              {
                label: tBooking("luggage"),
                value: tBooking("luggageCount", { count: booking.luggage }),
              },
              ...(booking.distanceKm
                ? [
                    {
                      label: tBooking("estimatedDistance"),
                      value: tBooking("distanceKm", { km: booking.distanceKm }),
                    },
                  ]
                : []),
              {
                label: t("payment"),
                value: tPayment(
                  { card: "payByCard", wallet: "payByWallet", cash: "payByCash" }[
                    booking.paymentMethod
                  ],
                ),
              },
            ],
          }
        : {
            service: tNav("stays"),
            name: booking.hotelName[contentLocale],
            image: booking.hotelImage,
            from: {
              label: tCheckout("checkIn"),
              value: formatDate(new Date(booking.checkIn), locale),
            },
            to: {
              label: tCheckout("checkOut"),
              value: formatDate(new Date(booking.checkOut), locale),
            },
            facts: [
              { label: t("room"), value: booking.roomName[contentLocale] },
              {
                label: t("duration"),
                value: tHotels("nightsCount", { count: booking.nights }),
              },
              {
                label: tCheckout("guests"),
                value: tHotels("guestsSummary", {
                  adults: booking.adults,
                  children: booking.children,
                }),
              },
              ...(booking.withBreakfast
                ? [
                    {
                      label: t("meals"),
                      value: tHotels("breakfastPriceLabel"),
                    },
                  ]
                : []),
            ],
          };

    const { customer } = booking;
    const message = booking.cancelled
      ? tWhatsApp("cancel", { ref: booking.ref })
      : [
          tWhatsApp("booking", { ref: booking.ref }),
          `${text.service} — ${text.name}`,
          ...[text.from, text.to, ...text.facts].map(
            ({ label, value }) => `${label}: ${value}`,
          ),
          ...(booking.kind === "trip" && booking.discount > 0
            ? [
                `${tPayment("discount")} (${booking.promoCode}): ${booking.discount.toLocaleString("en-US")} EGP`,
              ]
            : []),
          `${tCheckout("total")}: ${booking.total.toLocaleString("en-US")} EGP`,
          `${customer.firstName} ${customer.lastName} · ${formatPhone(customer.countryCode, customer.phone)}`,
        ].join("\n");

    return { ...text, whatsappHref: whatsappUrl(message) };
  };
}
