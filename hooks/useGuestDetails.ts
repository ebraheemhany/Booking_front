import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { GuestDetails } from "@/component_items/booking/GuestDetailsForm";
import { updateInfo } from "@/store/slices/profileSlice";
import type { AppDispatch, RootState } from "@/store/store";

/** بيانات صاحب الحجز: بتبدأ من الملف الشخصي وبتكمّله لو كان ناقص */
export function useGuestDetails() {
  const dispatch = useDispatch<AppDispatch>();
  const info = useSelector((state: RootState) => state.profile.info);
  const [guest, setGuest] = useState<GuestDetails>({
    firstName: info.firstName,
    lastName: info.lastName,
    email: info.email,
    phone: info.phone,
    countryCode: info.countryCode,
    country: info.country,
  });

  /** أول حجز بيملأ الملف الشخصي الفاضي، ومابيغيّرش ملف مكتوب */
  const rememberGuest = (details: GuestDetails) => {
    if (!info.firstName && !info.email) dispatch(updateInfo(details));
  };

  return { guest, setGuest, rememberGuest };
}
