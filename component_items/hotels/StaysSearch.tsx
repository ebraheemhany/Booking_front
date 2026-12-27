"use client";

import { useState } from "react";
import { isBefore, startOfToday } from "date-fns";
import { useDispatch, useStore } from "react-redux";
import {
  StaySearchBar,
  type StaySearchData,
} from "@/component_items/StaySearch/StaySearchBar";
import { setStaySearchData } from "@/store/slices/staySearchSlice";
import type { AppDispatch, RootState } from "@/store/store";
import type { HotelCardData } from "./HotelCard";
import type { HotelFiltersState } from "./HotelFiltersSheet";
import { mockHotelDetails } from "./mockHotelDetails";
import { StayResultsPage } from "./StayResultsPage";

const hotels: HotelCardData[] = mockHotelDetails.map((specs) => ({ specs }));

/** أكبر غرفة في كل فندق، عشان نخفي الفنادق اللي ماتكفيش الضيوف */
const largestRoom = new Map(
  mockHotelDetails.map(({ id, rooms }) => [
    id,
    Math.max(...rooms.map((room) => room.maxGuests)),
  ]),
);

/** بتحفظ البحث عشان صفحة الإقامات وصفحة الحجز يستخدموه */
export function saveStaySearch(dispatch: AppDispatch, data: StaySearchData) {
  dispatch(
    setStaySearchData({
      destination: data.destination,
      checkIn: data.dates.checkIn?.toISOString() ?? null,
      checkOut: data.dates.checkOut?.toISOString() ?? null,
      adults: data.guests.adults,
      children: data.guests.children,
    }),
  );
}

export function StaysSearch() {
  const dispatch = useDispatch<AppDispatch>();
  const store = useStore<RootState>();
  // بحث جاي من الصفحة الرئيسية أو من زيارة سابقة. التواريخ القديمة بتتشال.
  const [search, setSearch] = useState<StaySearchData>(() => {
    const saved = store.getState().staySearch;
    const upcoming =
      saved.checkIn && !isBefore(new Date(saved.checkIn), startOfToday());
    return {
      destination: saved.destination,
      dates: {
        checkIn: upcoming && saved.checkIn ? new Date(saved.checkIn) : null,
        checkOut: upcoming && saved.checkOut ? new Date(saved.checkOut) : null,
      },
      guests: { adults: saved.adults, children: saved.children },
    };
  });
  const [filters, setFilters] = useState<HotelFiltersState>({
    minStars: null,
    roomType: "all",
    amenities: [],
    minBudget: 500,
    maxBudget: 10000,
  });

  const handleSearch = (data: StaySearchData) => {
    setSearch(data);
    saveStaySearch(dispatch, data);
  };

  const guests = search.guests.adults + search.guests.children;
  const roomyHotels = hotels.filter(
    ({ specs }) => (largestRoom.get(specs.id) ?? 0) >= guests,
  );

  return (
    <>
      <div className="container-page relative z-10 -mt-12">
        <StaySearchBar initial={search} onSearch={handleSearch} />
      </div>
      <div className="container-page py-10 md:py-14">
        <StayResultsPage
          hotels={roomyHotels}
          guests={guests}
          filters={filters}
          onFiltersChange={setFilters}
          destination={search.destination?.key}
        />
      </div>
    </>
  );
}
