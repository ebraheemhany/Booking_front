"use client";

import { useMapEvents } from "react-leaflet";

// بيتتبع مركز الخريطة بعد كل تحريك. بيتحمّل في المتصفح بس لأن Leaflet محتاج window
export function MapCenterTracker({
  onMoveEnd,
}: {
  onMoveEnd: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    moveend: (e) => {
      const center = e.target.getCenter();
      onMoveEnd(center.lat, center.lng);
    },
  });
  return null;
}
