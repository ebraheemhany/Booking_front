"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useDispatch } from "react-redux";
import { useAirportLocation } from "@/hooks/useAirportLocation";
import { useRouter } from "@/i18n/navigation";
import { MIN_HOURS } from "@/lib/pricing";
import { changeTripType } from "@/lib/trip";
import { setBookingData } from "@/store/slices/bookingSlice";
import type { AppDispatch } from "@/store/store";
import { AirportSearchBar } from "./AirportSearchBar";
import type { TripDetailsData } from "./booking/TripDetailsStep";
import { saveStaySearch } from "./hotels/StaysSearch";
import { StaySearchBar } from "./StaySearch/StaySearchBar";

const tabs = ["limousine", "stays"] as const;

/** شريط الحجز في الصفحة الرئيسية: بيحفظ البحث ويفتح صفحة النتائج عليه */
export function HomeBooking() {
  const t = useTranslations("Nav");
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const airportLocation = useAirportLocation();
  const [active, setActive] = useState<(typeof tabs)[number]>("limousine");

  const [trip, setTrip] = useState<TripDetailsData>(() =>
    changeTripType(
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
      "arrival",
      airportLocation("cai"),
    ),
  );

  const searchCars = () => {
    dispatch(
      setBookingData({
        source: "lemozeen",
        tripType: trip.tripType,
        pickup: trip.pointA,
        dropoff: trip.pointB,
        date: trip.date?.toISOString() ?? null,
        time: trip.time,
        passengers: trip.passengers,
        luggage: trip.luggage,
        hours: trip.hours,
        selectedCar: null,
      }),
    );
    router.push("/feature/lemozeen");
  };

  return (
    <div className="rounded-3xl bg-card p-3 text-foreground shadow-2xl shadow-black/30 md:p-4">
      <div role="tablist" className="mb-3 flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`booking-tab-${tab}`}
            aria-selected={tab === active}
            aria-controls="booking-panel"
            onClick={() => setActive(tab)}
            className={`h-11 rounded-full px-6 text-sm font-semibold transition-colors ${
              tab === active
                ? "bg-secondary text-foreground dark:bg-accent dark:text-accent-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t(tab)}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="booking-panel"
        aria-labelledby={`booking-tab-${active}`}
        className="[&>div]:shadow-none"
      >
        {active === "limousine" ? (
          <AirportSearchBar
            value={trip}
            onChange={setTrip}
            onSearch={searchCars}
          />
        ) : (
          <StaySearchBar
            onSearch={(data) => {
              saveStaySearch(dispatch, data);
              router.push("/feature/stays");
            }}
          />
        )}
      </div>
    </div>
  );
}
