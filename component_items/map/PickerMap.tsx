"use client";

import { useEffect } from "react";
import { MapContainer, useMap, useMapEvents, ZoomControl } from "react-leaflet";
import type { GeoPoint } from "@/lib/geo";
import { MapResizeHandler } from "@/component_items/booking/MapResizeHandler";
import { MapTiles } from "./MapTiles";

interface PickerMapProps {
  initialCenter: GeoPoint;
  initialZoom: number;
  /** نقطة الخريطة تروح لها: نتيجة بحث أو موقع العميل */
  target: GeoPoint | null;
  onMoveStart: () => void;
  onMoveEnd: (point: GeoPoint) => void;
}

function MapEvents({
  target,
  onMoveStart,
  onMoveEnd,
}: Pick<PickerMapProps, "target" | "onMoveStart" | "onMoveEnd">) {
  const map = useMap();
  useMapEvents({
    movestart: onMoveStart,
    moveend: () => {
      const { lat, lng } = map.getCenter();
      onMoveEnd({ lat, lng });
    },
    // الضغط على مكان بيجيب الدبوس عليه
    click: ({ latlng }) => map.panTo(latlng),
  });

  useEffect(() => {
    if (target) map.setView([target.lat, target.lng], 16, { animate: false });
  }, [map, target]);

  return null;
}

export default function PickerMap({
  initialCenter,
  initialZoom,
  target,
  onMoveStart,
  onMoveEnd,
}: PickerMapProps) {
  return (
    <MapContainer
      center={[initialCenter.lat, initialCenter.lng]}
      zoom={initialZoom}
      zoomControl={false}
      className="h-full w-full"
    >
      <MapResizeHandler />
      <MapTiles />
      <ZoomControl position="bottomright" />
      <MapEvents
        target={target}
        onMoveStart={onMoveStart}
        onMoveEnd={onMoveEnd}
      />
    </MapContainer>
  );
}
