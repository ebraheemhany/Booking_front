"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { formatDate } from "@/lib/format";
import {
  Luggage,
  Users,
  CalendarDays,
  Clock,
  ArrowUpDown,
  ChevronDown,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { CounterField } from "./CounterField";
import { PrivateTripHours } from "./PrivateTripHours";
import { TripTypeSelector } from "./TripTypeSelector";
import { TimeWheelPicker } from "@/component_items/search/TimeWheelPicker";
import {
  LocationPicker,
  type LocationValue,
} from "@/component_items/search/LocationPicker";
import { airportKeys, type AirportKey } from "../airportData";
import { useAirportLocation } from "@/hooks/useAirportLocation";
import { changeTripType, fitsCar, getAirportKey, isTripPast } from "@/lib/trip";

export type TripType = "arrival" | "departure" | "private" | "dailyRental";

export interface TripDetailsData {
  tripType: TripType | null;
  pointA: LocationValue | null;
  pointB: LocationValue | null;
  date: Date | null;
  time: string;
  passengers: number;
  luggage: number;
  /** ساعات المشوار الخاص */
  hours: number;
}

interface TripDetailsStepProps {
  value: TripDetailsData;
  onChange: (value: TripDetailsData) => void;
  allowedTripTypes?: TripType[];
  /** السيارة المختارة، عشان السعة وسعر الساعة */
  car?: CarCardData;
}

const pointLabelsByTripType: Record<TripType, { a: string; b: string }> = {
  arrival: { a: "pointAirport", b: "pointDestination" },
  departure: { a: "pointPickup", b: "pointAirport" },
  private: { a: "pointA", b: "pointB" },
  dailyRental: { a: "pointStart", b: "pointEnd" },
};

const dateTimeClass = (filled: boolean) =>
  `flex min-h-14 min-w-0 flex-1 items-center gap-2.5 rounded-2xl bg-muted px-4 py-3 text-start transition-colors hover:bg-secondary ${
    filled ? "font-bold text-foreground" : "text-muted-foreground"
  }`;

export function TripDetailsStep({
  value,
  onChange,
  allowedTripTypes,
  car,
}: TripDetailsStepProps) {
  const capacity = car?.specs;
  const t = useTranslations("Booking");
  const locale = useLocale();
  const airportLocation = useAirportLocation();

  const update = (patch: Partial<TripDetailsData>) =>
    onChange({ ...value, ...patch });

  const isArrival = value.tripType === "arrival";
  const isDeparture = value.tripType === "departure";

  const handleSwapPoints = () => {
    const swapped = { pointA: value.pointB, pointB: value.pointA };
    // عكس مشوار الوصول هو مشوار مغادرة، والعكس
    if (isArrival) update({ ...swapped, tripType: "departure" });
    else if (isDeparture) update({ ...swapped, tripType: "arrival" });
    else update(swapped);
  };

  const tooManyForCar =
    capacity !== undefined &&
    !fitsCar(capacity, value.passengers, value.luggage);
  const isPast = isTripPast(value);

  const labels = value.tripType
    ? pointLabelsByTripType[value.tripType]
    : { a: "pointA", b: "pointB" };

  return (
    <div className="space-y-6 rounded-3xl border border-border bg-card p-4 sm:p-6">
      <TripTypeSelector
        value={value.tripType}
        onChange={(tripType) =>
          onChange(changeTripType(value, tripType, airportLocation("cai")))
        }
        allowedTripTypes={allowedTripTypes}
      />

      {/* النقطتين على طريق واحد */}
      <div className="relative rounded-2xl bg-muted">
        <span
          aria-hidden="true"
          className="absolute start-[2.1875rem] top-13 bottom-13 border-s-2 border-dashed border-gold"
        />
        {isArrival ? (
          <AirportPickerRow
            label="A"
            title={t(labels.a)}
            value={value.pointA}
            onChange={(key) => update({ pointA: airportLocation(key) })}
          />
        ) : (
          <LocationPickerRow
            label="A"
            title={t(labels.a)}
            value={value.pointA}
            onChange={(loc) => update({ pointA: loc })}
          />
        )}
        <div className="relative ms-17 me-4 border-t border-border">
          <button
            type="button"
            aria-label={t("swapPoints")}
            onClick={handleSwapPoints}
            className="absolute end-0 top-0 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-night text-gold transition-transform duration-300 hover:rotate-180 dark:bg-gold dark:text-night"
          >
            <ArrowUpDown className="h-5 w-5" />
          </button>
        </div>
        {isDeparture ? (
          <AirportPickerRow
            label="B"
            title={t(labels.b)}
            value={value.pointB}
            onChange={(key) => update({ pointB: airportLocation(key) })}
          />
        ) : (
          <LocationPickerRow
            label="B"
            title={t(labels.b)}
            value={value.pointB}
            onChange={(loc) => update({ pointB: loc })}
          />
        )}
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <TimeWheelPicker
              value={value.time}
              onChange={(time) => update({ time })}
              placeholder={t("addTime")}
              icon={<Clock className="h-4 w-4 shrink-0 text-brand" />}
              className={dateTimeClass(value.time !== "")}
            />

            <Popover>
              <PopoverTrigger className={dateTimeClass(value.date !== null)}>
                <CalendarDays className="h-4 w-4 shrink-0 text-brand" />
                {value.date ? formatDate(value.date, locale) : t("addDate")}
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={value.date ?? undefined}
                  onSelect={(d) => update({ date: d ?? null })}
                  disabled={{ before: new Date() }}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {value.tripType === "private" && (
          <PrivateTripHours
            trip={value}
            car={car}
            onChange={(hours) => update({ hours })}
          />
        )}

        <div className="flex flex-col gap-2 sm:flex-row lg:max-xl:flex-col">
          <CounterField
            icon={Luggage}
            label={t("luggage")}
            value={value.luggage}
            min={0}
            max={capacity?.luggage}
            onChange={(v) => update({ luggage: v })}
          />
          <CounterField
            icon={Users}
            label={t("passengers")}
            value={value.passengers}
            min={1}
            max={capacity?.seats}
            onChange={(v) => update({ passengers: v })}
          />
        </div>

        {capacity && (
          <p
            role={tooManyForCar ? "alert" : undefined}
            className={`text-sm ${
              tooManyForCar
                ? "font-semibold text-destructive"
                : "text-muted-foreground"
            }`}
          >
            {t(tooManyForCar ? "tooManyForCar" : "carCapacity", {
              seats: capacity.seats,
              luggage: capacity.luggage,
            })}
          </p>
        )}
        {isPast && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {t("timePassed")}
          </p>
        )}
      </div>
    </div>
  );
}

const PointMark = ({ label }: { label: "A" | "B" }) => (
  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-night">
    {label}
  </span>
);

const rowClass = "relative flex min-h-20 items-center rounded-2xl ps-4";

function LocationPickerRow({
  label,
  title,
  value,
  onChange,
}: {
  label: "A" | "B";
  title: string;
  value: LocationValue | null;
  onChange: (v: LocationValue) => void;
}) {
  return (
    <div className={rowClass}>
      <PointMark label={label} />
      <div className="flex min-w-0 flex-1 self-stretch pe-14 *:rounded-2xl">
        <LocationPicker value={value} onChange={onChange} label={title} plain />
      </div>
    </div>
  );
}

// حقل اختيار مطار من قائمة — بديل LocationPickerRow لما النقطة تمثل مطار
function AirportPickerRow({
  label,
  title,
  value,
  onChange,
}: {
  label: "A" | "B";
  title: string;
  value: LocationValue | null;
  onChange: (key: AirportKey) => void;
}) {
  const t = useTranslations("SearchBar");
  const [open, setOpen] = useState(false);
  const airport = getAirportKey(value);

  return (
    <div className={rowClass}>
      <PointMark label={label} />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="flex min-w-0 flex-1 items-center gap-2 self-stretch rounded-2xl px-4 pe-18 text-start">
          <span className="min-w-0">
            <span className="mb-0.5 block text-sm text-muted-foreground">
              {title}
            </span>
            <span className="flex items-center gap-2 font-bold">
              <span className="truncate">
                {airport
                  ? t("airportName", { city: t(`airports.${airport}`) })
                  : (value?.address ?? t("airportPlaceholder"))}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-brand" />
            </span>
          </span>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-(--available-height) w-72 gap-0 overflow-y-auto rounded-2xl border-border bg-card p-2 text-foreground"
        >
          {airportKeys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                onChange(key);
                setOpen(false);
              }}
              className={`rounded-xl px-4 py-3 text-start transition-colors hover:bg-muted ${
                airport === key ? "bg-muted font-bold text-brand" : ""
              }`}
            >
              {t("airportName", { city: t(`airports.${key}`) })}
            </button>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  );
}
