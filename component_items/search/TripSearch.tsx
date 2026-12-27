"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useDispatch, useStore } from "react-redux";
import { Search } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { AirportSearchBar } from "@/component_items/AirportSearchBar";
import type { AirportKey } from "@/component_items/airportData";
import {
  useRegisterAiHandlers,
  type AiTripSearch,
} from "@/component_items/agent/AiAssistantContext";
import { resolveLocation } from "@/component_items/agent/resolveLocation";
import {
  TripDetailsStep,
  type TripDetailsData,
  type TripType,
} from "@/component_items/booking/TripDetailsStep";
import { TripMapPanel } from "@/component_items/booking/TripMapPanel";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { mockCars } from "@/data/mockCars";
import { useAirportLocation } from "@/hooks/useAirportLocation";
import { clampHours, getTripQuote, MAX_HOURS, MIN_HOURS } from "@/lib/pricing";
import { ALL_TRIP_TYPES, changeTripType } from "@/lib/trip";
import { setBookingData } from "@/store/slices/bookingSlice";
import type { AppDispatch, RootState } from "@/store/store";
import type { FiltersState } from "./FiltersSheet";
import { SearchResultsPage } from "./SearchResultsPage";

// أعلى سعر في القائمة، مقرّب لفوق، عشان الفلتر يبدأ بكل السيارات ظاهرة
const BUDGET_MAX =
  Math.ceil(
    Math.max(
      ...mockCars.flatMap((car) =>
        ALL_TRIP_TYPES.map(
          (tripType) =>
            getTripQuote(car, {
              tripType,
              pointA: null,
              pointB: null,
              hours: MAX_HOURS,
            }).total,
        ),
      ),
    ) / 1000,
  ) * 1000;

interface TripSearchProps {
  source: "lemozeen" | "fastTrack";
  allowedTripTypes?: TripType[];
  /** لو false، المطار بيتكتب كنقطة عادية بدل قائمة المطارات */
  showAirportField?: boolean;
  /** رحلة جاهزة جاية من رابط عرض */
  preset?: { tripType: TripType; airport: AirportKey };
}

/** البحث عن سيارة: نوع المشوار هنا هو نفسه نوع السعر المعروض على السيارات */
export function TripSearch({
  source,
  allowedTripTypes = ALL_TRIP_TYPES,
  showAirportField = true,
  preset,
}: TripSearchProps) {
  const t = useTranslations("SearchBar");
  const dispatch = useDispatch<AppDispatch>();
  const store = useStore<RootState>();
  const router = useRouter();
  const airportLocation = useAirportLocation();
  const resultsRef = useRef<HTMLDivElement>(null);

  const [filters, setFilters] = useState<FiltersState>({
    carCategory: "all",
    wheelchairAccessible: false,
    minBudget: 0,
    maxBudget: BUDGET_MAX,
  });

  const [trip, setTrip] = useState<TripDetailsData>(() => {
    // الرجوع من صفحة السيارة بيرجّع نفس البحث
    const saved = store.getState().booking;
    if (!preset && saved.source === source && saved.tripType) {
      return {
        tripType: saved.tripType,
        pointA: saved.pickup,
        pointB: saved.dropoff,
        date: saved.date ? new Date(saved.date) : null,
        time: saved.time ?? "",
        passengers: saved.passengers ?? 1,
        luggage: saved.luggage ?? 0,
        hours: clampHours(saved.hours),
      };
    }
    return changeTripType(
      {
        tripType: null,
        pointA: null,
        pointB: null,
        date: null,
        time: "",
        passengers: 1,
        luggage: 0,
        hours: MIN_HOURS,
      },
      preset?.tripType ?? "arrival",
      airportLocation(preset?.airport ?? "cai"),
    );
  });

  const tripType = trip.tripType ?? "arrival";

  const setTripType = (next: TripType) =>
    setTrip((prev) => changeTripType(prev, next, airportLocation("cai")));

  const showResults = () =>
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const saveTrip = (car: CarCardData) =>
    dispatch(
      setBookingData({
        source,
        tripType,
        pickup: trip.pointA,
        dropoff: trip.pointB,
        date: trip.date?.toISOString() ?? null,
        time: trip.time,
        passengers: trip.passengers,
        luggage: trip.luggage,
        hours: trip.hours,
        selectedCar: car,
      }),
    );

  const openCar = (car: CarCardData, path = "") => {
    saveTrip(car);
    router.push(`/feature/lemozeen/${car.specs.id}${path}`);
  };

  // المساعد الذكي بيملأ نفس الفورم
  const fillFromAssistant = async (data: AiTripSearch) => {
    const nextType = data.tripType ?? tripType;
    const [from, to] = await Promise.all([
      resolveLocation(data.fromLocation, nextType === "arrival"),
      resolveLocation(data.toLocation, nextType === "departure"),
    ]);
    setTrip((prev) => {
      const next =
        data.tripType && allowedTripTypes.includes(data.tripType)
          ? changeTripType(prev, data.tripType, airportLocation("cai"))
          : prev;
      return {
        ...next,
        pointA: from ?? next.pointA,
        pointB: to ?? next.pointB,
        date: data.date ? new Date(data.date) : next.date,
        time: data.time ?? next.time,
        passengers: data.passengers ?? next.passengers,
        hours: data.hours ? clampHours(data.hours) : next.hours,
      };
    });
  };
  useRegisterAiHandlers({ onFillTripSearch: fillFromAssistant });

  return (
    <>
      <div className="container-page relative z-10 -mt-12 hidden lg:block">
        <AirportSearchBar
          value={trip}
          onChange={setTrip}
          onSearch={showResults}
          allowedTripTypes={allowedTripTypes}
          showAirportField={showAirportField}
        />
      </div>

      <div className="container-page relative z-10 -mt-12 space-y-4 lg:hidden">
        <TripDetailsStep
          value={trip}
          onChange={setTrip}
          allowedTripTypes={allowedTripTypes}
        />
        {trip.pointA && trip.pointB && (
          <TripMapPanel pointA={trip.pointA} pointB={trip.pointB} />
        )}
        <button
          type="button"
          onClick={showResults}
          className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-primary text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
        >
          <Search className="h-5 w-5" />
          {t("search")}
        </button>
      </div>

      <div ref={resultsRef} className="scroll-mt-18">
        <SearchResultsPage
          cars={mockCars}
          trip={trip}
          onTripTypeChange={setTripType}
          allowedTripTypes={allowedTripTypes}
          filters={filters}
          onFiltersChange={setFilters}
          budgetMax={BUDGET_MAX}
          onViewSpecs={(car) => openCar(car)}
          onBookNow={(car) => openCar(car, "/booking")}
        />
      </div>
    </>
  );
}
