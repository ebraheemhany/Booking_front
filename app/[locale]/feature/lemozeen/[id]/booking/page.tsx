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
import { BookingCarStage } from "@/component_items/booking/BookingCarStage";
import { TripSummaryBar } from "@/component_items/booking/TripSummaryBar";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { mockCars } from "@/data/mockCars";

import type { AppDispatch, RootState } from "@/store/store";
import { setBookingData } from "@/store/slices/bookingSlice";
import { useAirportLocation } from "@/hooks/useAirportLocation";
import { clampHours } from "@/lib/pricing";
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

  return (
    <>
      <BookingCarStage car={selectedCar.specs} />

      {stage === "review" ? (
        <div className="container-page py-8 md:py-12">
          <BookingReviewStep
            tripData={tripData}
            car={selectedCar}
            distanceKm={distanceKm}
            onConfirm={handleConfirmBooking}
            onBack={() => setStage("trip")}
          />
        </div>
      ) : (
        <div className="container-page grid grid-cols-1 gap-5 py-8 md:py-10 lg:grid-cols-2">
          <TripDetailsStep
            value={tripData}
            onChange={setTripData}
            allowedTripTypes={allowedTripTypes}
            car={selectedCar}
          />
          <TripMapPanel
            pointA={tripData.pointA}
            pointB={tripData.pointB}
            onDistanceCalculated={setDistanceKm}
          />
          <div className="lg:col-span-2">
            <TripSummaryBar
              car={selectedCar}
              trip={tripData}
              distanceKm={distanceKm}
              canContinue={canContinue}
              onNext={openReview}
            />
          </div>
        </div>
      )}
    </>
  );
}
