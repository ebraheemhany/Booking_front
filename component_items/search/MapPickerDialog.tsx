"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { LocationValue } from "./LocationPicker";
import { reverseGeocode } from "@/lib/geo";

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false },
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false },
);
const MapCenterTracker = dynamic(
  () => import("./MapCenterTracker").then((mod) => mod.MapCenterTracker),
  { ssr: false },
);

interface MapPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialLocation: LocationValue | null;
  onConfirm: (loc: LocationValue) => void;
}

const DEFAULT_CENTER: [number, number] = [30.0444, 31.2357]; // القاهرة

export function MapPickerDialog({
  open,
  onOpenChange,
  initialLocation,
  onConfirm,
}: MapPickerDialogProps) {
  const t = useTranslations("SearchBar");
  const locale = useLocale();
  const [center, setCenter] = useState<[number, number]>(
    initialLocation
      ? [initialLocation.lat, initialLocation.lng]
      : DEFAULT_CENTER,
  );
  const [address, setAddress] = useState(initialLocation?.address ?? "");
  const [loadingAddress, setLoadingAddress] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const requestRef = useRef(0);

  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    },
    [],
  );

  const lookupAddress = async (lat: number, lng: number) => {
    const request = ++requestRef.current;
    const result = await reverseGeocode({ lat, lng }, locale);
    // لو الخريطة اتحركت تاني، النتيجة القديمة تتجاهل
    if (request !== requestRef.current) return;
    setAddress(result);
    setLoadingAddress(false);
  };

  const handleCenterChanged = (lat: number, lng: number) => {
    setCenter([lat, lng]);
    // من أول ما الخريطة تتحرك، عشان مايتأكدش عنوان قديم مع مكان جديد
    setLoadingAddress(true);
    requestRef.current++;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => lookupAddress(lat, lng), 400);
  };

  const handleConfirm = () => {
    onConfirm({ address, lat: center[0], lng: center[1] });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[600px] max-w-2xl flex-col gap-0 overflow-hidden border-border bg-card p-0 text-foreground">
        <div className="relative flex-1">
          <MapContainer
            center={center}
            zoom={14}
            scrollWheelZoom
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapCenterTracker onMoveEnd={handleCenterChanged} />
          </MapContainer>

          {/* الدبوس ثابت في نص الشاشة — الخريطة هي اللي بتتحرك تحته */}
          <div className="pointer-events-none absolute inset-0 z-[1000] flex items-center justify-center">
            <MapPin className="-mt-8 h-9 w-9 fill-primary text-brand drop-shadow-lg" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15">
              <MapPin className="h-4 w-4 text-brand" />
            </div>
            <p className="truncate text-sm text-foreground/85">
              {loadingAddress
                ? t("locating")
                : address || t("destinationPlaceholder")}
            </p>
          </div>
          <Button
            onClick={handleConfirm}
            disabled={loadingAddress || !address}
            className="shrink-0 bg-primary font-bold text-primary-foreground hover:bg-primary/90"
          >
            {t("confirmLocation")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
