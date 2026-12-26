"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";

import { TripMapPanel } from "@/component_items/booking/TripMapPanel";
import {
  TripDetailsStep,
  type TripDetailsData,
} from "@/component_items/booking/TripDetailsStep";
import { BookingReviewStep } from "@/component_items/booking/BookingReviewStep";
import { SelectedCarBar } from "@/component_items/booking/SelectedCarBar";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { mockCars } from "@/data/mockCars";

import type { AppDispatch, RootState } from "@/store/store";
import { setBookingData } from "@/store/slices/bookingSlice";
import { useAirportLocation } from "@/hooks/useAirportLocation";
import { clampHours, getTripQuote } from "@/lib/pricing";
import {
  AIRPORT_TRIP_TYPES,
  ALL_TRIP_TYPES,
  canContinueTrip,
  changeTripType,
} from "@/lib/trip";

type BookingStage = "trip" | "review";

export default function BookingPage() {
  const t = useTranslations("Booking");
  const dispatch = useDispatch<AppDispatch>();
  const bookingData = useSelector((state: RootState) => state.booking);

  const airportLocation = useAirportLocation();

  const [tripData, setTripData] = useState<TripDetailsData>(() => {
    const saved: TripDetailsData = {
      tripType: bookingData.tripType,
      pointA: bookingData.pickup,
      pointB: bookingData.dropoff,
      date: bookingData.date ? new Date(bookingData.date) : null,
      time: bookingData.time ?? "",
      passengers: bookingData.passengers ?? 1,
      luggage: bookingData.luggage ?? 0,
      hours: clampHours(bookingData.hours),
    };
    // جاي من صفحة السيارة على طول من غير بحث
    return saved.tripType
      ? saved
      : changeTripType(saved, "arrival", airportLocation("cai"));
  });

  const [mobileView, setMobileView] = useState<"form" | "map">("form");
  const [stage, setStage] = useState<BookingStage>("trip");
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const router = useRouter();
  const params = useParams();
  const carId = params.id as string;

  const allowedTripTypes =
    bookingData.source === "fastTrack" ? AIRPORT_TRIP_TYPES : ALL_TRIP_TYPES;

  const selectedCar: CarCardData | null =
    mockCars.find((car) => car.specs.id === carId) ??
    bookingData.selectedCar ??
    null;

  const canContinue =
    selectedCar !== null && canContinueTrip(tripData, selectedCar.specs);

  const openReview = () => {
    setStage("review");
    window.scrollTo({ top: 0 });
  };

  const handleFormNext = () => {
    if (!canContinue) return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    if (isDesktop) {
      openReview();
    } else {
      setMobileView("map");
    }
  };

  const handleConfirmBooking = () => {
    // صفحة الدفع بتقرا السعر والرحلة من الـ store
    dispatch(
      setBookingData({
        tripType: tripData.tripType,
        pickup: tripData.pointA,
        dropoff: tripData.pointB,
        date: tripData.date ? tripData.date.toISOString() : null,
        time: tripData.time,
        passengers: tripData.passengers,
        luggage: tripData.luggage,
        hours: tripData.hours,
        distanceKm,
        selectedCar,
      }),
    );
    router.push(`/feature/lemozeen/${carId}/booking/payment`);
  };

  if (!selectedCar) {
    // المستخدم وصل هنا من غير ما يختار عربية (مثلاً refresh فضّى الـ Redux)
    return (
      <div className="mx-auto w-full px-4 py-8 text-center sm:w-[80%] md:w-[70%]">
        <p className="text-muted-foreground">{t("noBookingData")}</p>
      </div>
    );
  }

  if (stage === "review") {
    return (
      <div className="container-page py-8 md:py-12">
        <BookingReviewStep
          tripData={tripData}
          car={selectedCar}
          distanceKm={distanceKm}
          onConfirm={handleConfirmBooking}
          onBack={() => setStage("trip")}
        />
      </div>
    );
  }

  return (
    <div className="container-page space-y-6 py-8 md:py-12">
      <h1 className="sr-only">{t("confirmBooking")}</h1>
      <SelectedCarBar
        car={selectedCar.specs}
        price={getTripQuote(selectedCar, tripData).total}
      />
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_480px]">
        <div className={mobileView === "map" ? "block" : "hidden lg:block"}>
          <TripMapPanel
            tripType={tripData.tripType}
            pointA={tripData.pointA}
            pointB={tripData.pointB}
            passengers={tripData.passengers}
            onNext={openReview}
            nextDisabled={!canContinue}
            onBack={() => setMobileView("form")}
            onDistanceCalculated={setDistanceKm}
          />
        </div>

        <div className={mobileView === "form" ? "block" : "hidden lg:block"}>
          <TripDetailsStep
            value={tripData}
            onChange={setTripData}
            onNext={handleFormNext}
            allowedTripTypes={allowedTripTypes}
            car={selectedCar}
          />
        </div>
      </div>
    </div>
  );
}
