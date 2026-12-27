"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import { ArrowRight, CheckCircle2, Printer } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { useBookAgain } from "@/hooks/useBookAgain";
import { useBookingFormatter } from "@/hooks/useBookingFormatter";
import { Link } from "@/i18n/navigation";
import { getCountryName } from "@/lib/country";
import { formatDate } from "@/lib/format";
import { formatPhone } from "@/lib/guest";
import { getBookingStatus } from "@/store/slices/bookingsSlice";
import type { RootState } from "@/store/store";
import { BookingPrice } from "./BookingPrice";
import { BookingStatusBadge } from "./BookingStatusBadge";
import { TicketCut } from "./BookingTicket";
import { CancelBookingDialog } from "./CancelBookingDialog";

interface BookingDetailsProps {
  bookingRef: string;
  /** العميل لسه مخلّص الحجز */
  isNew: boolean;
  /** جاي من زرار "الفاتورة" */
  printOnOpen: boolean;
}

export function BookingDetails({
  bookingRef,
  isNew,
  printOnOpen,
}: BookingDetailsProps) {
  const t = useTranslations("Bookings");
  const tCheckout = useTranslations("Checkout");
  const tPayment = useTranslations("Payment");
  const locale = useLocale();
  const formatBooking = useBookingFormatter();
  const bookAgain = useBookAgain();
  const [cancelOpen, setCancelOpen] = useState(false);
  const booking = useSelector((state: RootState) =>
    state.bookings.items.find((b) => b.ref === bookingRef),
  );
  const found = booking !== undefined;

  useEffect(() => {
    if (!found || !printOnOpen) return;
    const timer = setTimeout(() => window.print(), 400);
    return () => clearTimeout(timer);
  }, [found, printOnOpen]);

  if (!booking) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold">{t("notFoundTitle")}</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          {t("notFoundDescription")}
        </p>
        <Link
          href="/feature/BookingPage"
          className="mt-6 inline-flex h-11 items-center rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-primary/85"
        >
          {t("title")}
        </Link>
      </div>
    );
  }

  const status = getBookingStatus(booking);
  const text = formatBooking(booking);
  const { customer } = booking;
  const celebrate = isNew && status !== "cancelled";

  const customerFields = [
    { label: t("name"), value: `${customer.firstName} ${customer.lastName}` },
    { label: tCheckout("email"), value: customer.email, ltr: true },
    {
      label: tCheckout("phone"),
      value: formatPhone(customer.countryCode, customer.phone),
      ltr: true,
    },
    ...(customer.country
      ? [
          {
            label: tCheckout("country"),
            value: getCountryName(customer.country, locale),
          },
        ]
      : []),
  ];

  return (
    <>
      <section className="bg-linear-to-b from-night to-[#14606d] px-4 pt-10 pb-32 text-white md:pt-12 print:hidden">
        <div className="mx-auto max-w-3xl">
          {celebrate ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-gold" />
              <h1 className="mt-4 text-4xl md:text-5xl rtl:leading-[1.35]">
                {t("savedTitle")}
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-white/85">
                {t("savedDescription")}
              </p>
              <a
                href={text.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-gold px-8 py-3 text-lg font-semibold text-night transition-opacity hover:opacity-90"
              >
                <FaWhatsapp className="h-6 w-6 shrink-0" />
                {t("sendWhatsApp")}
              </a>
            </div>
          ) : (
            <>
              <Link
                href="/feature/BookingPage"
                className="inline-flex items-center gap-1.5 font-semibold text-gold underline-offset-4 hover:underline"
              >
                <ArrowRight className="h-4 w-4 ltr:rotate-180" />
                {t("title")}
              </Link>
              <h1 className="mt-3 text-3xl md:text-4xl rtl:leading-[1.35]">
                {t("bookingNumber", { ref: booking.ref })}
              </h1>
            </>
          )}
        </div>
      </section>

      <div className="relative mx-auto -mt-20 w-full max-w-3xl px-4 pb-12 md:pb-16 print:mt-0 print:max-w-none print:p-0">
        {/* للطباعة بس: بدل هيدر الموقع */}
        <div className="mb-8 hidden items-end justify-between border-b border-border pb-4 print:flex">
          <span className="font-display text-3xl font-semibold text-brand">
            Masar
          </span>
          <span className="text-sm">
            {formatDate(new Date(booking.createdAt), locale)}
          </span>
        </div>

        <article className="overflow-clip rounded-3xl border border-border bg-card print:rounded-none print:border-0">
          <header className="flex items-center gap-4 p-5 sm:gap-6 sm:p-7">
            <div
              className={`relative shrink-0 overflow-hidden max-sm:hidden print:hidden ${
                booking.kind === "stay"
                  ? "h-32 w-28 rounded-t-full rounded-b-xl"
                  : "h-28 w-44 rounded-2xl"
              }`}
            >
              <Image
                src={text.image}
                alt=""
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-muted-foreground">{text.service}</p>
              <h2 className="text-2xl leading-snug sm:text-3xl sm:leading-snug">
                {text.name}
              </h2>
              <p className="mt-1 text-muted-foreground">
                {t("bookingNumber", { ref: booking.ref })}
              </p>
            </div>
            <BookingStatusBadge status={status} />
          </header>

          <dl className="grid grid-cols-1 gap-x-8 gap-y-5 px-5 pb-6 sm:grid-cols-2 sm:px-7">
            {[text.from, text.to].map(({ label, value }) => (
              <div key={label} className="rounded-2xl bg-muted p-4">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-bold leading-relaxed">{value}</dd>
              </div>
            ))}
            {text.facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <section className="border-t border-border p-5 sm:p-7">
            <h3 className="text-xl">{tCheckout("guestDetailsTitle")}</h3>
            <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {customerFields.map(({ label, value, ltr }) => (
                <div key={label} className="min-w-0">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1 break-words font-bold">
                    <bdi dir={ltr ? "ltr" : undefined}>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <TicketCut />
          <footer className="space-y-3 p-5 sm:p-7">
            {booking.kind === "trip" && booking.discount > 0 && (
              <div className="flex items-center justify-between text-sm text-success">
                <span>
                  {tPayment("discount")} ({booking.promoCode})
                </span>
                <span className="font-semibold">
                  − {booking.discount.toLocaleString("en-US")} EGP
                </span>
              </div>
            )}
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">{tCheckout("total")}</p>
                {status !== "cancelled" && (
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {t("notPaidYet")}
                  </p>
                )}
              </div>
              <BookingPrice total={booking.total} />
            </div>
          </footer>
        </article>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden">
          <Button
            variant="outline"
            className="h-12 gap-2 rounded-full px-6"
            onClick={() => window.print()}
          >
            <Printer className="h-4 w-4" />
            {t("print")}
          </Button>
          {/* في الحجز الجديد زرار واتساب ظاهر فوق */}
          {!celebrate && (
            <a
              href={text.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <FaWhatsapp className="h-4 w-4 text-success" />
              {t(status === "cancelled" ? "tellCancel" : "sendWhatsApp")}
            </a>
          )}
          {status === "upcoming" ? (
            <Button
              variant="ghost"
              className="h-12 rounded-full px-6 text-destructive hover:bg-destructive/10 hover:text-destructive sm:ms-auto"
              onClick={() => setCancelOpen(true)}
            >
              {t("actionCancel")}
            </Button>
          ) : (
            <Button
              className="h-12 rounded-full px-6 font-bold sm:ms-auto"
              onClick={() => bookAgain(booking)}
            >
              {t("actionBookAgain")}
            </Button>
          )}
        </div>

        <CancelBookingDialog
          booking={cancelOpen ? booking : null}
          onClose={() => setCancelOpen(false)}
        />
      </div>
    </>
  );
}
