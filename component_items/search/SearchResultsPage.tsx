"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Users } from "lucide-react";
import { getTripQuote } from "@/lib/pricing";
import { fitsCar } from "@/lib/trip";
import { whatsappUrl } from "@/lib/site";
import type { TripDetailsData, TripType } from "../booking/TripDetailsStep";
import { CarCard, type CarCardData } from "../cars/CarCard";
import { FiltersSheet, type FiltersState } from "./FiltersSheet";
import {
  ResultsToolbar,
  type SortOption,
  type ViewMode,
} from "./ResultsToolbar";

const HISTOGRAM_BUCKETS = 16;

interface SearchResultsPageProps {
  cars: CarCardData[];
  trip: TripDetailsData;
  onTripTypeChange: (tripType: TripType) => void;
  allowedTripTypes: TripType[];
  filters: FiltersState;
  onFiltersChange: (filters: FiltersState) => void;
  budgetMax: number;
  onViewSpecs: (car: CarCardData) => void;
  onBookNow: (car: CarCardData) => void;
}

export function SearchResultsPage({
  cars,
  trip,
  onTripTypeChange,
  allowedTripTypes,
  filters,
  onFiltersChange,
  budgetMax,
  onViewSpecs,
  onBookNow,
}: SearchResultsPageProps) {
  const t = useTranslations("Filters");
  const tWhatsApp = useTranslations("WhatsApp");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [view, setView] = useState<ViewMode>("grid");

  const { passengers, luggage, pointA, pointB, hours } = trip;
  const tripType = trip.tripType ?? "arrival";

  const roomyCars = useMemo(
    () =>
      cars
        .filter((car) => fitsCar(car.specs, passengers, luggage))
        .map((car) => ({
          car,
          quote: getTripQuote(car, { tripType, pointA, pointB, hours }),
        })),
    [cars, passengers, luggage, tripType, pointA, pointB, hours],
  );
  const tooSmallCount = cars.length - roomyCars.length;

  const filteredCars = useMemo(
    () =>
      roomyCars.filter(({ car, quote }) => {
        if (quote.total < filters.minBudget || quote.total > filters.maxBudget)
          return false;
        if (
          filters.carCategory !== "all" &&
          car.specs.category !== filters.carCategory
        )
          return false;
        return !filters.wheelchairAccessible || car.specs.wheelchairAccessible;
      }),
    [roomyCars, filters],
  );

  const sortedCars = useMemo(() => {
    if (sort !== "priceLow" && sort !== "priceHigh") return filteredCars;
    const direction = sort === "priceLow" ? 1 : -1;
    return [...filteredCars].sort(
      (a, b) => direction * (a.quote.total - b.quote.total),
    );
  }, [filteredCars, sort]);

  const histogram = useMemo(() => {
    const counts = new Array<number>(HISTOGRAM_BUCKETS).fill(0);
    roomyCars.forEach(({ quote }) => {
      const bucket = Math.floor((quote.total / budgetMax) * HISTOGRAM_BUCKETS);
      counts[Math.min(HISTOGRAM_BUCKETS - 1, bucket)]++;
    });
    return counts;
  }, [roomyCars, budgetMax]);

  return (
    <div className="container-page py-10 md:py-14">
      <ResultsToolbar
        title={t("carCount", { count: filteredCars.length })}
        sort={sort}
        onSortChange={setSort}
        view={view}
        onViewChange={setView}
        onOpenFilters={() => setFiltersOpen(true)}
      />

      <FiltersSheet
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        tripType={tripType}
        onTripTypeChange={onTripTypeChange}
        allowedTripTypes={allowedTripTypes}
        filters={filters}
        onChange={onFiltersChange}
        matchingCarsCount={filteredCars.length}
        histogram={histogram}
        budgetMin={0}
        budgetMax={budgetMax}
      />

      {tooSmallCount > 0 && roomyCars.length > 0 && (
        <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4 shrink-0 text-brand" />
          {t("hiddenByCapacity", { count: tooSmallCount })}
        </p>
      )}

      {sortedCars.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm text-muted-foreground">
            {roomyCars.length === 0 ? t("noCarFits") : t("noResults")}
          </p>
          {roomyCars.length === 0 && (
            <a
              href={whatsappUrl(tWhatsApp("group", { passengers, luggage }))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              {t("askForGroup")}
            </a>
          )}
        </div>
      ) : (
        <div
          className={
            view === "grid"
              ? "mt-8 grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "mt-4 flex flex-col"
          }
        >
          {sortedCars.map(({ car, quote }) => (
            <CarCard
              key={car.specs.id}
              car={car}
              tripType={tripType}
              quote={quote}
              layout={view}
              onViewSpecs={() => onViewSpecs(car)}
              onBookNow={() => onBookNow(car)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
