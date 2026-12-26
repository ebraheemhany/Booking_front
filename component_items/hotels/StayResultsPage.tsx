"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/site";
import {
  ResultsToolbar,
  type SortOption,
  type ViewMode,
} from "../search/ResultsToolbar";
import { HotelCard, type HotelCardData } from "./HotelCard";
import { HotelFiltersSheet, type HotelFiltersState } from "./HotelFiltersSheet";

interface StayResultsPageProps {
  hotels: HotelCardData[];
  /** عدد الضيوف بعد البحث، 0 قبله */
  guests: number;
  filters: HotelFiltersState;
  onFiltersChange: (filters: HotelFiltersState) => void;
  /** مفتاح الوجهة (مش الاسم المترجم) عشان الفلتر يشتغل في كل اللغات */
  destination?: string;
}

export function StayResultsPage({
  hotels,
  guests,
  filters,
  onFiltersChange,
  destination,
}: StayResultsPageProps) {
  const t = useTranslations("Hotels");
  const tWhatsApp = useTranslations("WhatsApp");
  const router = useRouter();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [view, setView] = useState<ViewMode>("grid");

  const availableAmenities = useMemo(() => {
    const set = new Set<string>();
    hotels.forEach((h) => h.specs.amenities.forEach((a) => set.add(a)));
    return Array.from(set);
  }, [hotels]);

  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const { specs } = hotel;

      if (
        destination &&
        destination !== "anywhere" &&
        specs.locationKey !== destination
      ) {
        return false;
      }

      if (
        specs.pricePerNight < filters.minBudget ||
        specs.pricePerNight > filters.maxBudget
      )
        return false;

      if (filters.minStars && specs.stars < filters.minStars) return false;

      if (filters.roomType !== "all" && specs.roomType !== filters.roomType)
        return false;

      if (
        filters.amenities.length > 0 &&
        !filters.amenities.every((a) => specs.amenities.includes(a))
      )
        return false;

      return true;
    });
  }, [hotels, filters, destination]);

  const sortedHotels = useMemo(() => {
    const list = [...filteredHotels];
    switch (sort) {
      case "priceLow":
        return list.sort(
          (a, b) => a.specs.pricePerNight - b.specs.pricePerNight,
        );
      case "priceHigh":
        return list.sort(
          (a, b) => b.specs.pricePerNight - a.specs.pricePerNight,
        );
      case "rating":
        return list.sort((a, b) => b.specs.stars - a.specs.stars);
      default:
        return list;
    }
  }, [filteredHotels, sort]);

  const handleView = (id: string) => {
    router.push(`/feature/stays/${id}`);
  };

  return (
    <div className="space-y-5">
      <ResultsToolbar
        sort={sort}
        onSortChange={setSort}
        view={view}
        onViewChange={setView}
        onOpenFilters={() => setFiltersOpen(true)}
        showRatingSort
      />

      <HotelFiltersSheet
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        filters={filters}
        onChange={onFiltersChange}
        matchingCount={filteredHotels.length}
        availableAmenities={availableAmenities}
      />

      {sortedHotels.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm text-muted-foreground">
            {hotels.length === 0
              ? t("noRoomFits", { count: guests })
              : t("noResults")}
          </p>
          {hotels.length === 0 && (
            <a
              href={whatsappUrl(tWhatsApp("groupStay", { count: guests }))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              {t("contactConcierge")}
            </a>
          )}
        </div>
      ) : (
        <div
          className={
            view === "grid"
              ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "flex flex-col gap-4"
          }
        >
          {sortedHotels.map((hotel) => (
            <HotelCard
              key={hotel.specs.id}
              hotel={hotel}
              layout={view}
              onView={handleView}
            />
          ))}
        </div>
      )}
    </div>
  );
}
