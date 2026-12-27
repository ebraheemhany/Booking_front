"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Route } from "lucide-react";
import type { LocationValue } from "@/component_items/search/LocationPicker";
import { fetchDrivingRoute, type RouteResult } from "@/lib/geo";

// Leaflet محتاج window، فالخريطة كلها بتتحمّل في المتصفح بس
const RouteMap = dynamic(() => import("@/component_items/map/RouteMap"), {
  ssr: false,
});

interface TripMapPanelProps {
  pointA: LocationValue | null;
  pointB: LocationValue | null;
  onDistanceCalculated?: (km: number | null) => void;
}

export function TripMapPanel({
  pointA,
  pointB,
  onDistanceCalculated,
}: TripMapPanelProps) {
  const t = useTranslations("Booking");
  const [route, setRoute] = useState<(RouteResult & { key: string }) | null>(
    null,
  );

  const routeKey =
    pointA && pointB
      ? `${pointA.lat},${pointA.lng};${pointB.lat},${pointB.lng}`
      : null;
  // المسار القديم مايظهرش لو النقط اتغيرت
  const currentRoute = route?.key === routeKey ? route : null;

  useEffect(() => {
    onDistanceCalculated?.(null);
    if (!pointA || !pointB || !routeKey) return;

    const controller = new AbortController();
    fetchDrivingRoute(pointA, pointB, controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setRoute({ key: routeKey, ...result });
      onDistanceCalculated?.(result.km);
    });
    return () => controller.abort();
  }, [pointA, pointB, routeKey, onDistanceCalculated]);

  return (
    <section
      aria-label={t("routePreview")}
      className="relative isolate h-96 overflow-hidden rounded-3xl bg-secondary lg:h-full lg:min-h-[34rem]"
    >
      <div className="absolute inset-0 z-0">
        <RouteMap
          pointA={pointA}
          pointB={pointB}
          routePath={currentRoute?.path ?? null}
        />
      </div>
      <p className="pointer-events-none absolute start-4 top-4 z-10 flex items-center gap-2.5 rounded-full bg-night px-5 py-3 font-semibold text-white shadow-lg">
        <Route className="h-5 w-5 text-gold" />
        {routeKey === null
          ? t("completeTripToSeeRoute")
          : currentRoute
            ? t("distanceKm", { km: currentRoute.km })
            : "..."}
      </p>
    </section>
  );
}
