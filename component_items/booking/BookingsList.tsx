"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import { ArrowRight } from "lucide-react";
import { useBookAgain } from "@/hooks/useBookAgain";
import { useBookingFormatter } from "@/hooks/useBookingFormatter";
import { Link } from "@/i18n/navigation";
import {
  getBookingStatus,
  type BookingStatus,
  type SavedBooking,
} from "@/store/slices/bookingsSlice";
import type { RootState } from "@/store/store";
import { BookingPrice } from "./BookingPrice";
import { BookingStatusBadge } from "./BookingStatusBadge";
import { CancelBookingDialog } from "./CancelBookingDialog";

type Tab = "all" | BookingStatus;

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "tabAll" },
  { key: "upcoming", label: "tabUpcoming" },
  { key: "done", label: "tabDone" },
  { key: "cancelled", label: "tabCancelled" },
];

const actionClass =
  "flex h-10 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary";

export function BookingsList() {
  const t = useTranslations("Bookings");
  const tNav = useTranslations("Nav");
  const formatBooking = useBookingFormatter();
  const bookAgain = useBookAgain();
  const items = useSelector((state: RootState) => state.bookings.items);
  const [tab, setTab] = useState<Tab>("all");
  const [cancelling, setCancelling] = useState<SavedBooking | null>(null);

  const bookings = items.map((booking) => ({
    booking,
    status: getBookingStatus(booking),
  }));
  const inTab = (key: Tab) =>
    bookings.filter(({ status }) => key === "all" || status === key);
  const visible = inTab(tab);

  return (
    <>
      <div className="mt-6 flex gap-5 overflow-x-auto border-b border-border">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => setTab(key)}
            className={`shrink-0 border-b-2 py-3 text-sm transition-colors ${
              tab === key
                ? "border-primary font-semibold text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {t(label)}
            <span className="ms-1.5 text-xs text-muted-foreground">
              {inTab(key).length}
            </span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border px-5 py-16 text-center">
          <h2 className="font-semibold">{t("emptyTitle")}</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("emptyDescription")}
          </p>
          {items.length === 0 && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/feature/lemozeen"
                className="flex h-11 items-center rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-primary/85"
              >
                {tNav("limousine")}
              </Link>
              <Link
                href="/feature/stays"
                className="flex h-11 items-center rounded-lg border border-border bg-card px-6 text-sm font-bold hover:border-primary"
              >
                {tNav("stays")}
              </Link>
            </div>
          )}
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {visible.map(({ booking, status }) => {
            const text = formatBooking(booking);
            const detailsHref = `/feature/BookingPage/${booking.ref}`;
            return (
              <li
                key={booking.ref}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={text.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-bold">{text.name}</h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {text.service}
                      <span className="block sm:ms-2 sm:inline">
                        {booking.ref}
                      </span>
                    </p>
                  </div>
                  <BookingStatusBadge status={status} />
                </div>

                <div
                  className={`mt-4 grid gap-3 rounded-xl bg-muted p-4 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-center ${
                    status === "cancelled" ? "opacity-60" : ""
                  }`}
                >
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {text.from.label}
                    </p>
                    <p className="mt-0.5 font-medium">{text.from.value}</p>
                  </div>
                  <ArrowRight className="hidden h-4 w-4 text-brand sm:block rtl:rotate-180" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {text.to.label}
                    </p>
                    <p className="mt-0.5 font-medium">{text.to.value}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">
                  {text.facts
                    .slice(0, 3)
                    .map(({ value }) => value)
                    .join(" · ")}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <BookingPrice total={booking.total} />
                  <div className="flex flex-wrap gap-2">
                    {status === "upcoming" && (
                      <button
                        type="button"
                        onClick={() => setCancelling(booking)}
                        className="flex h-10 items-center rounded-lg px-4 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                      >
                        {t("actionCancel")}
                      </button>
                    )}
                    {status === "done" && (
                      <Link
                        href={`${detailsHref}?print=1`}
                        className={actionClass}
                      >
                        {t("actionInvoice")}
                      </Link>
                    )}
                    {status !== "upcoming" && (
                      <button
                        type="button"
                        onClick={() => bookAgain(booking)}
                        className={actionClass}
                      >
                        {t("actionBookAgain")}
                      </button>
                    )}
                    <Link href={detailsHref} className={actionClass}>
                      {t("actionDetails")}
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <CancelBookingDialog
        booking={cancelling}
        onClose={() => setCancelling(null)}
      />
    </>
  );
}
