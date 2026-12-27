import { useState } from "react";
import { useTranslations } from "next-intl";
import type { GeoPoint } from "@/lib/geo";

/** موقع العميل الحالي من المتصفح */
export function useCurrentPlace() {
  const t = useTranslations("SearchBar");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const locate = (onFound: (point: GeoPoint) => void | Promise<void>) => {
    if (!navigator.geolocation) {
      setLocationError(t("locationNotSupported"));
      return;
    }
    setLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        await onFound({ lat: coords.latitude, lng: coords.longitude });
        setLocating(false);
      },
      () => {
        setLocationError(t("locationDenied"));
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  return { locate, locating, locationError };
}
