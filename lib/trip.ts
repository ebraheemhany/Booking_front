import type { LocationValue } from "@/component_items/search/LocationPicker";
import type {
  TripDetailsData,
  TripType,
} from "@/component_items/booking/TripDetailsStep";
import {
  airportCoordinates,
  airportKeys,
  type AirportKey,
} from "@/component_items/airportData";
import { withTime } from "@/lib/format";
import { straightLineKm } from "@/lib/geo";

export const ALL_TRIP_TYPES: TripType[] = [
  "arrival",
  "departure",
  "private",
  "dailyRental",
];
export const AIRPORT_TRIP_TYPES: TripType[] = ["arrival", "departure"];

/** مفاتيح أسماء أنواع الرحلات في Booking */
export const tripTypeLabelKey: Record<TripType, string> = {
  arrival: "tripArrival",
  departure: "tripDeparture",
  private: "tripPrivate",
  dailyRental: "tripDailyRental",
};

/** لو النقطة دي مطار من القائمة بيرجّع مفتاحه، غير كده null */
export function getAirportKey(point: LocationValue | null): AirportKey | null {
  if (!point) return null;
  return (
    airportKeys.find(
      (key) =>
        airportCoordinates[key].lat === point.lat &&
        airportCoordinates[key].lng === point.lng,
    ) ?? null
  );
}

// البحث عن "مطار القاهرة" بيرجّع نقطة بعيدة عن الصالات 5 كم، فليها دايرة لوحدها
const airportAreas = [
  ...airportKeys.map((key) => ({ ...airportCoordinates[key], radiusKm: 2.5 })),
  { lat: 30.1148, lng: 31.3504, radiusKm: 0.3 },
];

/** النقطة جوه مطار أو قدامه؟ العميل ممكن يختاره من البحث أو من الخريطة */
export function isAirportPoint(point: LocationValue | null): boolean {
  return (
    point !== null &&
    airportAreas.some((area) => straightLineKm(area, point) <= area.radiusKm)
  );
}

/**
 * تغيير نوع الرحلة مع نقل المطار للخانة الصح:
 * الوصول بيبدأ من المطار، والمغادرة بتنتهي عنده، والمشوار الخاص من غير مطار.
 */
export function changeTripType(
  data: TripDetailsData,
  tripType: TripType,
  defaultAirport: LocationValue,
): TripDetailsData {
  if (tripType === "dailyRental") return { ...data, tripType };

  const { pointA, pointB } = data;
  if (tripType === "private") {
    // المطار اللي اتحط تلقائي مايفضلش هنا، وإلا السعر هيتحسب بسعر المطار
    return {
      ...data,
      tripType,
      pointA: getAirportKey(pointA) ? null : pointA,
      pointB: getAirportKey(pointB) ? null : pointB,
    };
  }
  const airport = getAirportKey(pointA)
    ? pointA
    : getAirportKey(pointB)
      ? pointB
      : defaultAirport;
  const place =
    [pointB, pointA].find((p) => p && !getAirportKey(p)) ?? null;

  return tripType === "arrival"
    ? { ...data, tripType, pointA: airport, pointB: place }
    : { ...data, tripType, pointA: place, pointB: airport };
}

export function isTripComplete(data: TripDetailsData): boolean {
  return Boolean(
    data.tripType && data.pointA && data.pointB && data.date && data.time,
  );
}

/** العربية تكفي الركاب والشنط؟ */
export function fitsCar(
  specs: { seats: number; luggage: number },
  passengers: number,
  luggage: number,
): boolean {
  return specs.seats >= passengers && specs.luggage >= luggage;
}

export function isTripPast({ date, time }: TripDetailsData): boolean {
  return date !== null && time !== "" && withTime(date, time) < new Date();
}

/** الرحلة كاملة، وموعدها لسه ماجاش، والعربية (لو اتحددت) تكفيها */
export function canContinueTrip(
  data: TripDetailsData,
  capacity?: { seats: number; luggage: number },
): boolean {
  return (
    isTripComplete(data) &&
    !isTripPast(data) &&
    (!capacity || fitsCar(capacity, data.passengers, data.luggage))
  );
}
