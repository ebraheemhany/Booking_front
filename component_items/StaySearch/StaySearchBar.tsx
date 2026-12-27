"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DestinationPicker, type DestinationValue } from "./DestinationPicker";
import { DateRangePicker, type DateRangeValue } from "./DateRangePicker";
import { GuestsPicker, type GuestsValue } from "./GuestsPicker";

export interface StaySearchData {
  destination: DestinationValue | null;
  dates: DateRangeValue;
  guests: GuestsValue;
}

interface StaySearchBarProps {
  initial?: StaySearchData;
  onSearch: (data: StaySearchData) => void;
}

export function StaySearchBar({ initial, onSearch }: StaySearchBarProps) {
  const t = useTranslations("StaySearch");

  const [destination, setDestination] = useState<DestinationValue | null>(
    initial?.destination ?? null,
  );
  const [dates, setDates] = useState<DateRangeValue>(
    initial?.dates ?? { checkIn: null, checkOut: null },
  );
  const [guests, setGuests] = useState<GuestsValue>(
    initial?.guests ?? { adults: 2, children: 0 },
  );

  const handleSearchClick = () => {
    onSearch({ destination, dates, guests });
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5">
      <div className="flex w-full flex-col divide-y divide-border md:flex-row md:divide-x md:divide-y-0">
        <DestinationPicker value={destination} onChange={setDestination} />
        <DateRangePicker value={dates} onChange={setDates} />
        <GuestsPicker value={guests} onChange={setGuests} />

        <Button
          onClick={handleSearchClick}
          className="h-14 shrink-0 gap-2 rounded-none px-8 text-sm font-bold md:h-auto"
        >
          <Search className="h-4 w-4" />
          {t("search")}
        </Button>
      </div>
    </div>
  );
}
