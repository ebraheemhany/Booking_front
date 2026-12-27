"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { format } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import {
  Plane,
  CalendarDays,
  Clock,
  Users,
  Search,
  ChevronDown,
  X,
  Check,
  Briefcase,
  CalendarClock,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { TimeWheelPicker } from "./search/TimeWheelPicker";
import { PassengersLuggagePicker } from "./search/PassengersLuggagePicker";
import { LocationPicker } from "./search/LocationPicker";
import { airportKeys, type AirportKey } from "./airportData";
import { PrivateTripHours } from "./booking/PrivateTripHours";
import type { TripDetailsData, TripType } from "./booking/TripDetailsStep";
import { useAirportLocation } from "@/hooks/useAirportLocation";
import {
  ALL_TRIP_TYPES,
  changeTripType,
  getAirportKey,
  tripTypeLabelKey,
} from "@/lib/trip";

const tripTypes: { value: TripType; icon: React.ElementType }[] = [
  { value: "arrival", icon: Plane },
  { value: "departure", icon: Plane },
  { value: "private", icon: Briefcase },
  { value: "dailyRental", icon: CalendarClock },
];

interface AirportSearchBarProps {
  value: TripDetailsData;
  onChange: (data: TripDetailsData) => void;
  /** الضغط على زرار البحث */
  onSearch: () => void;
  /** الأنواع المسموح ظهورها في القائمة. لو مش محدد، بتتعرض الأنواع الأربعة كلهم. */
  allowedTripTypes?: TripType[];
  /** لو false، حقل المطار بيتحول لحقل نقطة عادي (LocationPicker) بدل قائمة المطارات. افتراضيًا true. */
  showAirportField?: boolean;
}

// ── حقل المطار كـ component منفصل عشان نستخدمه مرتين من غير تكرار ──
function AirportField({
  airport,
  onChange,
}: {
  airport: AirportKey;
  onChange: (airport: AirportKey) => void;
}) {
  const t = useTranslations("SearchBar");
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={`flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-start transition-colors ${
          open ? "ring-2 ring-inset ring-primary" : ""
        }`}
      >
        <Plane className="h-4 w-4 shrink-0 text-muted-foreground/70" />
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
            {t("airport")}
          </p>
          <p className="truncate text-sm font-bold text-foreground">
            {t(`airports.${airport}`)}
          </p>
        </div>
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
                className={`flex items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-muted ${
                  isSelected ? "font-bold text-brand" : "text-foreground/85"
                }`}
              >
                <span className="truncate">{t(`airports.${key}`)}</span>
                <Plane className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70" />
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function AirportSearchBar({
  value,
  onChange,
  onSearch,
  allowedTripTypes = ALL_TRIP_TYPES,
  showAirportField = true,
}: AirportSearchBarProps) {
  const locale = useLocale();
  const t = useTranslations("SearchBar");
  const tBooking = useTranslations("Booking");
  const tCommon = useTranslations("Common");
  const airportLocation = useAirportLocation();

  const [tripTypeOpen, setTripTypeOpen] = useState(false);
  const [showSelectCarMessage, setShowSelectCarMessage] = useState(false);

  const dateLocale = locale === "ar" ? ar : enUS;
  const tripType = value.tripType ?? "arrival";
  const date = value.date ?? undefined;

  const update = (patch: Partial<TripDetailsData>) =>
    onChange({ ...value, ...patch });

  const availableTripTypes = tripTypes.filter((type) =>
    allowedTripTypes.includes(type.value),
  );

  const getTripTypeLabel = (type: TripType) => {
    // صفحة المطار بس: "من المطار / إلى المطار" أوضح من "وصول / مغادرة"
    if (allowedTripTypes.length === 2) {
      if (type === "arrival") return t("tripTypeFromAirport");
      if (type === "departure") return t("tripTypeToAirport");
    }
    return tBooking(tripTypeLabelKey[type]);
  };

  /** النقطة A أو B: قائمة مطارات أو مكان على الخريطة حسب نوع الرحلة */
  const renderPoint = (point: "pointA" | "pointB") => {
    const isAirport =
      showAirportField &&
      tripType === (point === "pointA" ? "arrival" : "departure");

    return isAirport ? (
      <AirportField
        airport={getAirportKey(value[point]) ?? "cai"}
        onChange={(key) => update({ [point]: airportLocation(key) })}
      />
    ) : (
      <LocationPicker
        value={value[point]}
        onChange={(location) => update({ [point]: location })}
        label={t(point === "pointA" ? "departureLocation" : "dropoffLocation")}
      />
    );
  };

  const handleSearchClick = () => {
    setShowSelectCarMessage(true);
    onSearch();
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5">
      <div className="grid w-full grid-cols-2 divide-border max-lg:gap-px max-lg:bg-border max-lg:[&>:not(:last-child)]:bg-card md:grid-cols-3 lg:flex lg:divide-x">
        {/* نوع المشوار */}
        <Popover open={tripTypeOpen} onOpenChange={setTripTypeOpen}>
          <PopoverTrigger
            className={`flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-start transition-colors ${
              tripTypeOpen ? "ring-2 ring-inset ring-primary" : ""
            }`}
          >
            <Plane className="h-4 w-4 shrink-0 text-muted-foreground/70" />
            <div className="min-w-0 flex-1">
              <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
                {t("tripType")}
              </p>
              <p className="truncate text-sm font-bold text-foreground">
                {getTripTypeLabel(tripType)}
              </p>
            </div>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-72 border-border bg-card p-0 text-foreground"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="text-sm font-bold">{t("tripType")}</p>
              <button
                aria-label={tCommon("close")}
                onClick={() => setTripTypeOpen(false)}
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 p-3">
              {availableTripTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = tripType === type.value;
                return (
                  <button
                    key={type.value}
                    onClick={() => {
                      onChange(
                        changeTripType(
                          value,
                          type.value,
                          airportLocation("cai"),
                        ),
                      );
                      setTripTypeOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                      isSelected
                        ? "border-primary bg-primary/15 font-bold text-brand"
                        : "border-border text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1 truncate text-start">
                      {getTripTypeLabel(type.value)}
                    </span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-brand" />
                    )}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        {/* من وإلى */}
        {renderPoint("pointA")}
        {renderPoint("pointB")}

        {/* التاريخ */}
        <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3">
          <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground/70" />
          <div className="min-w-0 flex-1">
            <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
              {t("date")}
            </p>
            <Popover>
              <PopoverTrigger className="flex w-full items-center gap-1 text-sm font-bold text-foreground">
                <span className="truncate">
                  {date
                    ? format(date, "d MMMM", { locale: dateLocale })
                    : t("datePlaceholder")}
                </span>
                <ChevronDown className="h-3 w-3 shrink-0 text-muted-foreground" />
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(next) => update({ date: next ?? null })}
                  locale={dateLocale}
                  disabled={{ before: new Date() }}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* الوقت */}
        <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3">
          <Clock className="h-4 w-4 shrink-0 text-muted-foreground/70" />
          <div className="min-w-0 flex-1">
            <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
              {t("time")}
            </p>
            <TimeWheelPicker
              value={value.time}
              onChange={(time) => update({ time })}
              placeholder={t("timePlaceholder")}
            />
          </div>
        </div>

        {/* الركاب والأمتعة */}
        <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3">
          <Users className="h-4 w-4 shrink-0 text-muted-foreground/70" />
          <div className="min-w-0 flex-1">
            <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
              {t("passengers")}
            </p>
            <PassengersLuggagePicker
              passengers={value.passengers}
              luggage={value.luggage}
              onChange={(passengers, luggage) =>
                update({ passengers, luggage })
              }
            />
          </div>
        </div>

        {/* زرار البحث */}
        <Button
          onClick={handleSearchClick}
          className="h-14 shrink-0 gap-2 rounded-none px-6 text-sm font-bold max-lg:col-span-full lg:h-auto"
        >
          <Search className="h-4 w-4" />
          {t("search")}
        </Button>
      </div>

      {tripType === "private" && (
        <PrivateTripHours
          trip={value}
          onChange={(hours) => update({ hours })}
          className="flex-row items-center gap-4 border-t border-border px-4 py-3 [&>div]:max-w-72"
        />
      )}

      {showSelectCarMessage && (
        <div className="border-t border-border px-4 py-3">
          <p className="text-center text-sm font-bold text-brand">
            {tBooking("selectSuitableCar")}
          </p>
        </div>
      )}
    </div>
  );
}
