"use client";

import { useTranslations } from "next-intl";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { ConfirmDialog } from "@/component_items/ConfirmDialog";
import { cancelBooking, type SavedBooking } from "@/store/slices/bookingsSlice";
import type { AppDispatch } from "@/store/store";

interface CancelBookingDialogProps {
  /** null = مقفول */
  booking: SavedBooking | null;
  onClose: () => void;
}

export function CancelBookingDialog({
  booking,
  onClose,
}: CancelBookingDialogProps) {
  const t = useTranslations("Bookings");
  const tHotels = useTranslations("Hotels");
  const dispatch = useDispatch<AppDispatch>();

  return (
    <ConfirmDialog
      open={booking !== null}
      onClose={onClose}
      title={t("cancelTitle")}
      description={
        <>
          {booking && t("cancelDescription", { ref: booking.ref })}
          {booking?.kind === "stay" && (
            <span className="mt-2 block font-semibold text-foreground">
              {tHotels(
                booking.freeCancellation
                  ? "freeCancellation"
                  : "noFreeCancellation",
              )}
            </span>
          )}
        </>
      }
      confirmLabel={t("actionCancel")}
      onConfirm={() => {
        if (!booking) return;
        dispatch(cancelBooking(booking.ref));
        toast.success(t("cancelDone", { ref: booking.ref }));
        onClose();
      }}
    />
  );
}
