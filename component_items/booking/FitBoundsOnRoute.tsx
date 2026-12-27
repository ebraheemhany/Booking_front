"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import type { LocationValue } from "@/component_items/search/LocationPicker";

interface FitBoundsOnRouteProps {
  pointA: LocationValue | null;
  pointB: LocationValue | null;
  routePath: [number, number][] | null;
}

/** بيظبط الخريطة على المسار، أو على النقطة الوحيدة لو التانية لسه ماتحددتش */
export function FitBoundsOnRoute({
  pointA,
  pointB,
  routePath,
}: FitBoundsOnRouteProps) {
  const map = useMap();

  useEffect(() => {
    const points = [pointA, pointB].flatMap((p): [number, number][] =>
      p ? [[p.lat, p.lng]] : [],
    );
    if (points.length === 0) return;

    const fit = () => {
      const container = map.getContainer();
      if (container.clientWidth === 0 || container.clientHeight === 0) return;

      map.invalidateSize({ pan: false });
      if (points.length === 1) {
        map.setView(points[0], 11);
        return;
      }
      map.fitBounds(L.latLngBounds([...points, ...(routePath ?? [])]), {
        // مساحة فوق للدبابيس وكارت المسافة
        paddingTopLeft: [48, 96],
        paddingBottomRight: [48, 48],
        maxZoom: 15,
      });
    };

    const timer = setTimeout(fit, 150);
    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(map.getContainer());

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
    };
  }, [map, pointA, pointB, routePath]);

  return null;
}
