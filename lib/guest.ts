import type { GuestDetails } from "@/component_items/booking/GuestDetailsForm";
import { toDigits } from "./digits";

/** الحقول الناقصة أو المكتوبة غلط بترتيب الفورم (الدولة اختيارية) */
export function invalidGuestFields(guest: GuestDetails) {
  const valid = {
    firstName: guest.firstName.trim() !== "",
    lastName: guest.lastName.trim() !== "",
    email: /^\S+@\S+\.\S+$/.test(guest.email.trim()),
    phone: toDigits(guest.phone).length >= 7,
  };
  return (Object.keys(valid) as (keyof typeof valid)[]).filter(
    (field) => !valid[field],
  );
}

export const isGuestComplete = (guest: GuestDetails): boolean =>
  invalidGuestFields(guest).length === 0;

/** ودّي العميل لأول حقل ناقص */
export function focusInvalidGuestField(guest: GuestDetails) {
  const [first] = invalidGuestFields(guest);
  if (first) document.getElementById(`guest-${first}`)?.focus();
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
