"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useDispatch, useSelector } from "react-redux";
import { Camera, KeyRound, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { AUTH_READY } from "@/lib/site";
import { toAvatar } from "@/lib/photo";
import { clearBookingData } from "@/store/slices/bookingSlice";
import { clearBookings, getBookingStatus } from "@/store/slices/bookingsSlice";
import { clearProfile, setPhoto } from "@/store/slices/profileSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { ConfirmDialog } from "./ConfirmDialog";
import { AddressesSection } from "./profile/AddressesSection";
import { PersonalInfoSection } from "./profile/PersonalInfoSection";
import { SectionCard } from "./profile/SectionCard";

export default function ProfilePage() {
  const t = useTranslations("Profile");
  const dispatch = useDispatch<AppDispatch>();
  const { info, photo } = useSelector((state: RootState) => state.profile);
  const bookings = useSelector((state: RootState) => state.bookings.items);
  const fileRef = useRef<HTMLInputElement>(null);
  const [clearOpen, setClearOpen] = useState(false);

  const name = `${info.firstName} ${info.lastName}`.trim();
  const initials = `${info.firstName.charAt(0)}${info.lastName.charAt(0)}`;
  const statuses = bookings.map(getBookingStatus);
  const stats = [
    { label: t("totalBookings"), value: statuses.length },
    {
      label: t("upcomingTrips"),
      value: statuses.filter((status) => status === "upcoming").length,
    },
    {
      label: t("completedTrips"),
      value: statuses.filter((status) => status === "done").length,
    },
  ];

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      dispatch(setPhoto(await toAvatar(file)));
    } catch {
      toast.error(t("photoError"));
    }
  };

  const handleClear = () => {
    dispatch(clearProfile());
    dispatch(clearBookings());
    dispatch(clearBookingData());
    setClearOpen(false);
    toast.success(t("cleared"));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/15 text-2xl font-bold text-brand">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- data URL من جهاز العميل
            <img src={photo} alt="" className="h-full w-full object-cover" />
          ) : (
            initials || <User className="h-8 w-8" />
          )}
        </span>
        <h2 className="min-w-0 flex-1 text-2xl font-bold">
          {name || t("guestName")}
        </h2>
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            aria-label={t("editPhoto")}
            className="hidden"
          />
          <Button
            variant="outline"
            className="h-10 gap-2 px-4"
            onClick={() => fileRef.current?.click()}
          >
            <Camera className="h-4 w-4" />
            {t("editPhoto")}
          </Button>
          {photo && (
            <Button
              variant="ghost"
              className="h-10 px-4 text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => dispatch(setPhoto(null))}
            >
              {t("removePhoto")}
            </Button>
          )}
        </div>
      </div>

      <Link
        href="/feature/BookingPage"
        className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-5 text-center transition-colors hover:border-primary"
      >
        {stats.map(({ label, value }) => (
          <span key={label} className="px-2">
            <span className="block text-2xl font-bold">{value}</span>
            <span className="mt-1 block text-xs text-muted-foreground">
              {label}
            </span>
          </span>
        ))}
      </Link>

      <PersonalInfoSection />
      <AddressesSection />

      {AUTH_READY && (
        <SectionCard title={t("securityTitle")}>
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-3 text-sm font-semibold">
              <KeyRound className="h-4 w-4 text-brand" />
              {t("password")}
            </p>
            <Link
              href="/feature/Forget_Password"
              className="text-sm font-semibold text-brand hover:underline"
            >
              {t("changePassword")}
            </Link>
          </div>
        </SectionCard>
      )}

      <section className="flex flex-col gap-4 rounded-2xl border border-dashed border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-bold">{t("deleteTitle")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("deleteDescription")}
          </p>
        </div>
        <Button
          variant="outline"
          className="h-10 shrink-0 border-destructive px-5 text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={() => setClearOpen(true)}
        >
          {t("deleteTitle")}
        </Button>
      </section>

      <ConfirmDialog
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        title={t("deleteTitle")}
        description={t("deleteDescription")}
        confirmLabel={t("deleteTitle")}
        onConfirm={handleClear}
      />
    </div>
  );
}
