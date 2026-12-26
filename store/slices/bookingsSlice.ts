import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { GuestDetails } from "@/component_items/booking/GuestDetailsForm";
import type { PaymentMethod } from "@/component_items/booking/PaymentMethodSelector";
import type { TripType } from "@/component_items/booking/TripDetailsStep";
import type { LocationValue } from "@/component_items/search/LocationPicker";
import { withTime } from "@/lib/format";

type LocalizedText = { ar: string; en: string };

interface BookingBase {
  /** رقم الحجز اللي العميل بيشوفه */
  ref: string;
  createdAt: string;
  cancelled: boolean;
  customer: GuestDetails;
  /** المبلغ المطلوب بالجنيه بعد الخصم */
  total: number;
}

export interface TripBooking extends BookingBase {
  kind: "trip";
  source: "lemozeen" | "fastTrack";
  tripType: TripType;
  pickup: LocationValue;
  dropoff: LocationValue;
  date: string;
  time: string;
  passengers: number;
  luggage: number;
  /** للمشوار الخاص اللي اتحسب بالساعة */
  hours?: number | null;
  distanceKm?: number | null;
  carId: string;
  carName: LocalizedText;
  carImage: string;
  paymentMethod: PaymentMethod;
  promoCode: string | null;
  discount: number;
}

export interface StayBooking extends BookingBase {
  kind: "stay";
  hotelId: string;
  hotelName: LocalizedText;
  hotelImage: string;
  hotelStars: number;
  location: LocalizedText;
  roomName: LocalizedText;
  withBreakfast: boolean;
  freeCancellation: boolean;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
}

export type SavedBooking = TripBooking | StayBooking;
export type BookingStatus = "upcoming" | "done" | "cancelled";

/** حجوزات العميل المحفوظة على جهازه لحد ما الـ backend يتوصل */
const bookingsSlice = createSlice({
  name: "bookings",
  initialState: { items: [] as SavedBooking[] },
  reducers: {
    addBooking: (state, action: PayloadAction<SavedBooking>) => {
      state.items.unshift(action.payload);
    },
    cancelBooking: (state, action: PayloadAction<string>) => {
      const booking = state.items.find((b) => b.ref === action.payload);
      if (booking) booking.cancelled = true;
    },
    clearBookings: (state) => {
      state.items = [];
    },
  },
});

export const { addBooking, cancelBooking, clearBookings } =
  bookingsSlice.actions;
export default bookingsSlice.reducer;

export function createBookingRef(): string {
  return `MSR-${Date.now().toString().slice(-8)}`;
}

export function getBookingStatus(booking: SavedBooking): BookingStatus {
  if (booking.cancelled) return "cancelled";
  const end =
    booking.kind === "trip"
      ? withTime(new Date(booking.date), booking.time)
      : new Date(booking.checkOut);
  return end < new Date() ? "done" : "upcoming";
}
