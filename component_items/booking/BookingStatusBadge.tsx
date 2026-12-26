"use client";

import { useTranslations } from "next-intl";
import type { BookingStatus } from "@/store/slices/bookingsSlice";

const LABEL: Record<BookingStatus, string> = {
  upcoming: "statusUpcoming",
  done: "statusDone",
  cancelled: "statusCancelled",
};

const CLASSES: Record<BookingStatus, string> = {
  upcoming: "bg-primary/15 text-brand",
  done: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive/10 text-destructive",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const t = useTranslations("Bookings");
  return (
    <span
      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${CLASSES[status]}`}
    >
      {t(LABEL[status])}
    </span>
  );
}
