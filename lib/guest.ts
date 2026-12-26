import type { GuestDetails } from "@/component_items/booking/GuestDetailsForm";
import { toDigits } from "./digits";

/** الاسم والبريد والهاتف كاملين وبصيغة صحيحة؟ (الدولة اختيارية) */
export function isGuestComplete(guest: GuestDetails): boolean {
  return Boolean(
    guest.firstName.trim() &&
      guest.lastName.trim() &&
      /^\S+@\S+\.\S+$/.test(guest.email.trim()) &&
      toDigits(guest.phone).length >= 7,
  );
}

export function cleanGuest(guest: GuestDetails): GuestDetails {
  return {
    ...guest,
    firstName: guest.firstName.trim(),
    lastName: guest.lastName.trim(),
    email: guest.email.trim(),
    phone: toDigits(guest.phone),
  };
}

/**
 * الرقم كامل بكود الدولة: +20 1001234567
 * الصفر اللي في الأول بيتكتب جوه الدولة بس، ما عدا إيطاليا.
 */
export function formatPhone(countryCode: string, phone: string): string {
  const national = countryCode === "+39" ? phone : phone.replace(/^0/, "");
  return `${countryCode} ${national}`;
}
