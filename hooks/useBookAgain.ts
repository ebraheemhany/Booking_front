import { useDispatch } from "react-redux";
import { mockCars } from "@/data/mockCars";
import { useRouter } from "@/i18n/navigation";
import { setBookingData } from "@/store/slices/bookingSlice";
import type { SavedBooking } from "@/store/slices/bookingsSlice";
import { setStaySearchData } from "@/store/slices/staySearchSlice";
import type { AppDispatch } from "@/store/store";

/** يفتح نفس الحجز ببياناته، والعميل يختار تاريخ جديد بس */
export function useBookAgain() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  return (booking: SavedBooking) => {
    if (booking.kind === "stay") {
      dispatch(
        setStaySearchData({
          checkIn: null,
          checkOut: null,
          adults: booking.adults,
          children: booking.children,
        }),
      );
      router.push(`/feature/stays/${booking.hotelId}`);
      return;
    }

    dispatch(
      setBookingData({
        source: booking.source,
        tripType: booking.tripType,
        pickup: booking.pickup,
        dropoff: booking.dropoff,
        date: null,
        time: booking.time,
        passengers: booking.passengers,
        luggage: booking.luggage,
        hours: booking.hours ?? null,
        selectedCar:
          mockCars.find((car) => car.specs.id === booking.carId) ?? null,
      }),
    );
    router.push(`/feature/lemozeen/${booking.carId}/booking`);
  };
}
