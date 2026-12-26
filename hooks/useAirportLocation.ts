import { useCallback } from "react";
import { useTranslations } from "next-intl";
import {
  airportCoordinates,
  type AirportKey,
} from "@/component_items/airportData";
import type { LocationValue } from "@/component_items/search/LocationPicker";

/** بيحوّل مفتاح المطار لنقطة على الخريطة باسم المطار بلغة المستخدم */
export function useAirportLocation() {
  const t = useTranslations("SearchBar");

  return useCallback(
    (key: AirportKey): LocationValue => ({
      address: t("airportName", { city: t(`airports.${key}`) }),
      ...airportCoordinates[key],
    }),
    [t],
  );
}
