"use client";

import { useDispatch, useSelector } from "react-redux";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useRouter } from "@/i18n/navigation";
import type { CarDetailData } from "@/data/carDetails";
import { clampHours, getTripQuote } from "@/lib/pricing";
import { setBookingData } from "@/store/slices/bookingSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { CarDetailsView } from "./CarDetailsView";

export function CarDetails({ car }: { car: CarDetailData }) {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const locale = useContentLocale();
  const { source, tripType, pickup, dropoff, hours } = useSelector(
    (state: RootState) => state.booking,
  );

  const handleBookNow = () => {
    dispatch(
      setBookingData({ source: source ?? "lemozeen", selectedCar: car }),
    );
    router.push(`/feature/lemozeen/${car.specs.id}/booking`);
  };

  return (
    <div className="container-page py-8 md:py-12">
      <CarDetailsView
        specs={car.specs}
        // نفس الرحلة اللي العميل اختارها في البحث، عشان السعر مايتغيرش
        quote={getTripQuote(car, {
          tripType,
          pointA: pickup,
          pointB: dropoff,
          hours: clampHours(hours),
        })}
        images={car.images}
        description={car.description[locale]}
        bookingsCount={car.bookingsCount}
        isMostRequested={car.specs.id === "1"}
        onBookNow={handleBookNow}
      />
    </div>
  );
}
