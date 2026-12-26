"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  StaySearchBar,
  type StaySearchData,
} from "@/component_items/StaySearch/StaySearchBar";
import { setStaySearchData } from "@/store/slices/staySearchSlice";
import type { AppDispatch } from "@/store/store";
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

export function StaysSearch() {
  const dispatch = useDispatch<AppDispatch>();
  const [search, setSearch] = useState<StaySearchData | null>(null);
  const [filters, setFilters] = useState<HotelFiltersState>({
    minStars: null,
    roomType: "all",
    amenities: [],
    minBudget: 500,
    maxBudget: 10000,
  });

  const handleSearch = (data: StaySearchData) => {
    setSearch(data);
    dispatch(
      setStaySearchData({
        destination: data.destination,
        checkIn: data.dates.checkIn?.toISOString() ?? null,
        checkOut: data.dates.checkOut?.toISOString() ?? null,
        adults: data.guests.adults,
        children: data.guests.children,
      }),
    );
  };

  const guests = search ? search.guests.adults + search.guests.children : 0;
  const roomyHotels = hotels.filter(
    ({ specs }) => (largestRoom.get(specs.id) ?? 0) >= guests,
  );

  return (
    <>
      <div className="container-page relative z-10 -mt-12">
        <StaySearchBar onSearch={handleSearch} />
      </div>
      <div className="container-page py-10 md:py-14">
        <StayResultsPage
          hotels={roomyHotels}
          guests={guests}
          filters={filters}
          onFiltersChange={setFilters}
          destination={search?.destination?.key}
        />
      </div>
    </>
  );
}
