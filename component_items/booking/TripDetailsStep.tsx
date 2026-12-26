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
import { Button } from "@/components/ui/button";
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
import {
  canContinueTrip,
  changeTripType,
  fitsCar,
  getAirportKey,
  isTripPast,
} from "@/lib/trip";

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
  onNext: () => void;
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
  `flex flex-1 items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm hover:bg-muted ${
    filled ? "font-bold text-foreground" : "text-muted-foreground"
  }`;

export function TripDetailsStep({
  value,
  onChange,
  onNext,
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
    <div className="flex h-full flex-col space-y-4">
      <TripTypeSelector
        value={value.tripType}
        onChange={(tripType) =>
          onChange(changeTripType(value, tripType, airportLocation("cai")))
        }
        allowedTripTypes={allowedTripTypes}
      />

      <div className="space-y-4 rounded-xl border border-border bg-card p-4">
        <div className="relative space-y-2">
          <button
            type="button"
            aria-label={t("swapPoints")}
            onClick={handleSwapPoints}
            className=" hidden sm:absolute   sm:start-0 top-1/2 z-10 sm:flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:bg-muted"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
          </button>

          <div className="ps-0 sm:ps-9">
            {isArrival ? (
              <AirportPickerRow
                label="A"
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
          </div>
          <div className="ps-0  sm:ps-9 sm:mt-0 ">
            {isDeparture ? (
              <AirportPickerRow
                label="B"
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
        </div>

        <div>
          <p className="mb-2 text-sm font-bold text-foreground/85">
            {t("dateAndTime")}
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <TimeWheelPicker
              value={value.time}
              onChange={(time) => update({ time })}
              placeholder={t("addTime")}
              icon={<Clock className="h-4 w-4 text-muted-foreground" />}
              className={dateTimeClass(value.time !== "")}
            />

            <Popover>
              <PopoverTrigger className={dateTimeClass(value.date !== null)}>
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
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

        <div className=" flex flex-col sm:flex-row gap-2">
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
            className={`text-xs ${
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
          <p role="alert" className="text-xs font-semibold text-destructive">
            {t("timePassed")}
          </p>
        )}
      </div>

      <div className="flex-1" />

      <Button
        onClick={onNext}
        disabled={!canContinueTrip(value, capacity)}
        className="h-12 w-full bg-primary font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
      >
        {t("next")}
      </Button>
    </div>
  );
}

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
    <div className="flex items-center overflow-hidden rounded-xl border border-border ps-3">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
        {label}
      </span>
      <LocationPicker value={value} onChange={onChange} label={title} />
    </div>
  );
}

// حقل اختيار مطار من قائمة — بديل LocationPickerRow لما النقطة تمثل مطار
function AirportPickerRow({
  label,
  value,
  onChange,
}: {
  label: "A" | "B";
  value: LocationValue | null;
  onChange: (key: AirportKey) => void;
}) {
  const tSearchBar = useTranslations("SearchBar");
  const [open, setOpen] = useState(false);
  const airport = getAirportKey(value);

  return (
    <div className="flex items-center gap-2 rounded-xl border border-border px-3 py-2.5">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
        {label}
      </span>
      <div className="min-w-0 flex-1">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger className="flex w-full items-center justify-between text-sm text-foreground">
            <span className="truncate">
              {airport
                ? tSearchBar(`airports.${airport}`)
                : (value?.address ?? tSearchBar("airportPlaceholder"))}
            </span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-72 border-border bg-card p-0 text-foreground"
          >
            <div className="flex flex-col divide-y divide-border">
              {airportKeys.map((key) => {
                const isSelected = airport === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      onChange(key);
                      setOpen(false);
                    }}
                    className={`px-4 py-3 text-start text-sm transition-colors hover:bg-muted ${
                      isSelected ? "font-bold text-brand" : "text-foreground/85"
                    }`}
                  >
                    {tSearchBar(`airports.${key}`)}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
