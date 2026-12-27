"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  Briefcase,
  CalendarDays,
  Clock,
  Hourglass,
  MapPin,
  Users,
} from "lucide-react";
import { useContentLocale } from "@/hooks/useContentLocale";
import { Link } from "@/i18n/navigation";
import { formatDate, formatTime } from "@/lib/format";
import { tripTypeLabelKey } from "@/lib/trip";
import type { CarCardData } from "@/component_items/cars/CarCard";
import type { TripType } from "./TripDetailsStep";

interface TripTicketDetailsProps {
  car: CarCardData;
  tripType: TripType;
  from: string;
  to: string;
  date: string;
  time: string;
  passengers: number;
  luggage: number;
  hours: number | null;
  distanceKm: number | null;
}

/** ملخص الرحلة جوه التذكرة */
export function TripTicketDetails({
  car,
  tripType,
  from,
  to,
  date,
  time,
  passengers,
  luggage,
  hours,
  distanceKm,
}: TripTicketDetailsProps) {
  const t = useTranslations("Booking");
  const tProfile = useTranslations("Profile");
  const locale = useLocale();
  const contentLocale = useContentLocale();

  const facts = [
    { icon: CalendarDays, text: formatDate(new Date(date), locale) },
    { icon: Clock, text: formatTime(time, locale) },
    { icon: Users, text: t("passengersCount", { count: passengers }) },
    { icon: Briefcase, text: t("luggageCount", { count: luggage }) },
    hours !== null && {
      icon: Hourglass,
      text: t("hoursCount", { count: hours }),
    },
    distanceKm !== null && {
      icon: MapPin,
      text: t("distanceKm", { km: distanceKm }),
    },
  ].filter((fact) => fact !== false);

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl leading-snug">
            <bdi>{car.specs.name[contentLocale]}</bdi>
          </h2>
          <p className="text-white/80">{t(tripTypeLabelKey[tripType])}</p>
        </div>
        <Link
          href={`/feature/lemozeen/${car.specs.id}/booking`}
          className="shrink-0 py-1 font-semibold text-gold underline-offset-4 hover:underline"
        >
          {tProfile("edit")}
        </Link>
      </div>

      <ol className="relative mt-5 space-y-4">
        <span
          aria-hidden="true"
          className="absolute start-[0.8125rem] top-7 bottom-7 border-s-2 border-dashed border-gold/70"
        />
        {[from, to].map((address, i) => (
          <li key={i} className="relative flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-night">
              {i === 0 ? "A" : "B"}
            </span>
            <span className="min-w-0 pt-0.5 font-semibold wrap-break-word">
              {address}
            </span>
          </li>
        ))}
      </ol>

      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/90">
        {facts.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2">
            <Icon className="h-4 w-4 shrink-0 text-gold" />
            {text}
          </li>
        ))}
      </ul>
    </>
  );
}
