import type { SavedBooking } from "@/store/slices/bookingsSlice";

export const WELCOME_PROMO = { code: "WELCOME10", percent: 10 } as const;

type PromoResult =
  | { ok: true; discount: number }
  | { ok: false; reason: "promoInvalid" | "promoLimousineOnly" | "promoUsed" };

/** WELCOME10: خصم 10% على أول حجز ليموزين */
export function applyPromo(
  code: string,
  price: number,
  source: "lemozeen" | "fastTrack",
  bookings: SavedBooking[],
): PromoResult {
  if (code.trim().toUpperCase() !== WELCOME_PROMO.code) {
    return { ok: false, reason: "promoInvalid" };
  }
  if (source !== "lemozeen") {
    return { ok: false, reason: "promoLimousineOnly" };
  }
  const hasBookedBefore = bookings.some(
    (b) => b.kind === "trip" && b.source === "lemozeen" && !b.cancelled,
  );
  if (hasBookedBefore) return { ok: false, reason: "promoUsed" };

  return { ok: true, discount: Math.round((price * WELCOME_PROMO.percent) / 100) };
}
