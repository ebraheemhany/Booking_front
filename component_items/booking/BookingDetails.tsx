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
    <div className="mx-auto w-full max-w-3xl px-4 py-10 md:py-14 print:max-w-none print:p-0">
      {/* للطباعة بس: بدل هيدر الموقع */}
      <div className="mb-8 hidden items-end justify-between border-b border-border pb-4 print:flex">
        <span className="font-display text-3xl font-semibold text-brand">
          Masar
        </span>
        <span className="text-sm">
          {formatDate(new Date(booking.createdAt), locale)}
        </span>
      </div>

      {celebrate ? (
        <div className="mb-8 text-center print:hidden">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <CheckCircle2 className="h-9 w-9 text-success" />
          </span>
          <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
            {t("savedTitle")}
          </h1>
          <p className="mx-auto mt-2 max-w-lg leading-relaxed text-muted-foreground">
            {t("savedDescription")}
          </p>
          <a
            href={text.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center gap-2.5 rounded-lg bg-primary px-7 font-bold text-primary-foreground transition-colors hover:bg-primary/85"
          >
            <FaWhatsapp className="h-5 w-5" />
            {t("sendWhatsApp")}
          </a>
        </div>
      ) : (
        <Link
          href="/feature/BookingPage"
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline print:hidden"
        >
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          {t("title")}
        </Link>
      )}

      <article className="overflow-hidden rounded-2xl border border-border bg-card print:rounded-none print:border-0">
        <header className="flex items-center gap-4 border-b border-border p-5">
          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl max-sm:hidden print:hidden">
            <Image
              src={text.image}
              alt=""
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted-foreground">{text.service}</p>
            <h2 className="text-lg font-bold">{text.name}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {t("bookingNumber", { ref: booking.ref })}
            </p>
          </div>
          <BookingStatusBadge status={status} />
        </header>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-5 p-5 sm:grid-cols-2">
          {[text.from, text.to].map(({ label, value }) => (
            <div key={label} className="rounded-xl bg-muted p-4">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-sm font-bold leading-relaxed">
                {value}
              </dd>
            </div>
          ))}
          {text.facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-sm font-bold">{value}</dd>
            </div>
          ))}
        </dl>

        <section className="border-t border-border p-5">
          <h3 className="text-sm font-bold">{tCheckout("guestDetailsTitle")}</h3>
          <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {customerFields.map(({ label, value, ltr }) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 break-words text-sm font-bold">
                  <bdi dir={ltr ? "ltr" : undefined}>{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="space-y-3 border-t border-border bg-muted p-5">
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
                <p className="mt-0.5 text-xs text-muted-foreground">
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
          className="h-11 gap-2 px-5"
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
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-muted"
          >
            <FaWhatsapp className="h-4 w-4 text-success" />
            {t(status === "cancelled" ? "tellCancel" : "sendWhatsApp")}
          </a>
        )}
        {status === "upcoming" ? (
          <Button
            variant="ghost"
            className="h-11 px-5 text-destructive hover:bg-destructive/10 hover:text-destructive sm:ms-auto"
            onClick={() => setCancelOpen(true)}
          >
            {t("actionCancel")}
          </Button>
        ) : (
          <Button
            className="h-11 px-5 font-bold sm:ms-auto"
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
  );
}
