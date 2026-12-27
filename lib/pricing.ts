import type { CarCardData } from "@/component_items/cars/CarCard";
import type { RoomOption } from "@/component_items/hotels/HotelCard";
import type {
  TripDetailsData,
  TripType,
} from "@/component_items/booking/TripDetailsStep";
import { isAirportPoint } from "./trip";

/** حدود ساعات المشوار الخاص */
export const MIN_HOURS = 4;
export const MAX_HOURS = 12;

export function clampHours(hours: number | null | undefined): number {
  return Math.min(MAX_HOURS, Math.max(MIN_HOURS, Math.round(hours || 0)));
}

/**
 * total: السعر الكلي بالجنيه.
 * basis: نوع المشوار اللي السعر محسوب عليه.
 * hours: بيتحدد لما السعر يكون بالساعة بس.
 * isDailyCap: سعر الساعات عدّى سعر الإيجار اليومي، فاتحسب باليومي.
 */
export type TripQuote = { total: number; isDailyCap: boolean } & (
  | { basis: "private"; hours: number }
  | { basis: Exclude<TripType, "private">; hours: null }
);

/**
 * سعر العربية للرحلة دي. المشوار الخاص بيتحسب بالساعة وعمره ما يزيد عن الإيجار
 * اليومي، ولو طرف منه مطار بيتحسب بسعر مشوار المطار.
 */
export function getTripQuote(
  { pricing }: Pick<CarCardData, "pricing">,
  trip: Pick<TripDetailsData, "tripType" | "pointA" | "pointB" | "hours">,
): TripQuote {
  const basis = getPriceBasis(trip);

  if (basis !== "private") {
    const total = (pricing[basis] ?? pricing.arrival)?.price ?? 0;
    return { total, basis, hours: null, isDailyCap: false };
  }

  const hours = clampHours(trip.hours);
  const hourlyTotal = (pricing.private?.perHour ?? 0) * hours;
  const dailyPrice = pricing.dailyRental?.price ?? Infinity;
  return {
    total: Math.min(hourlyTotal, dailyPrice),
    basis,
    hours,
    isDailyCap: hourlyTotal > dailyPrice,
  };
}

/** الكيلومترات اللي سعر المشوار شاملها، والإيجار اليومي مالوش حد هنا */
export function getExtraKm(
  car: Pick<CarCardData, "pricing">,
  trip: Pick<TripDetailsData, "tripType" | "pointA" | "pointB">,
  distanceKm: number | null,
): { km: number; included: number } | null {
  const included = car.pricing.private?.kmIncluded;
  if (
    included === undefined ||
    distanceKm === null ||
    distanceKm <= included ||
    getPriceBasis(trip) === "dailyRental"
  )
    return null;
  return { km: distanceKm, included };
}

export function getPriceBasis({
  tripType,
  pointA,
  pointB,
}: Pick<TripDetailsData, "tripType" | "pointA" | "pointB">): TripType {
  if (tripType === "private") {
    if (isAirportPoint(pointA)) return "arrival";
    if (isAirportPoint(pointB)) return "departure";
  }
  return tripType ?? "arrival";
}

/** سعر الليلة للغرفة، مع الإفطار لو متاح واختاره الضيف */
export function getRoomPrice(room: RoomOption, withBreakfast: boolean) {
  return withBreakfast && room.breakfastPrice !== null
    ? room.breakfastPrice
    : room.basePrice;
}
