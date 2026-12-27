"use client";

import { MapContainer, Marker, Polyline, ZoomControl } from "react-leaflet";
import L from "leaflet";
import type { LocationValue } from "@/component_items/search/LocationPicker";
import { FitBoundsOnRoute } from "@/component_items/booking/FitBoundsOnRoute";
import { MapResizeHandler } from "@/component_items/booking/MapResizeHandler";
import { MapTiles } from "./MapTiles";

const EGYPT: [number, number] = [26.8206, 30.8025];

const pin = (label: "A" | "B") =>
  L.divIcon({
    className: "",
    html: `<span class="map-pin map-pin-${label.toLowerCase()}"><b>${label}</b></span>`,
    iconSize: [40, 40],
    iconAnchor: [20, 48],
  });
const pins = { A: pin("A"), B: pin("B") };

interface RouteMapProps {
  pointA: LocationValue | null;
  pointB: LocationValue | null;
  routePath: [number, number][] | null;
}

/** خريطة المسار: طريق كحلي بخط دهبي متقطع زي طريق مسار في باقي الموقع */
export default function RouteMap({ pointA, pointB, routePath }: RouteMapProps) {
  return (
    <MapContainer
      center={pointA ? [pointA.lat, pointA.lng] : EGYPT}
      zoom={pointA ? 11 : 6}
      zoomControl={false}
      className="h-full w-full"
    >
      <MapResizeHandler />
      <MapTiles />
      <ZoomControl position="bottomright" />
      {routePath && (
        <>
          <Polyline
            positions={routePath}
            pathOptions={{ color: "#dcb468", weight: 11 }}
          />
          <Polyline
            positions={routePath}
            pathOptions={{ color: "#0a2a33", weight: 7 }}
          />
          <Polyline
            positions={routePath}
            pathOptions={{ color: "#dcb468", weight: 1.5, dashArray: "7 8" }}
          />
        </>
      )}
      {pointA && (
        <Marker
          position={[pointA.lat, pointA.lng]}
          icon={pins.A}
          title={pointA.address}
        />
      )}
      {pointB && (
        <Marker
          position={[pointB.lat, pointB.lng]}
          icon={pins.B}
          title={pointB.address}
        />
      )}
      <FitBoundsOnRoute pointA={pointA} pointB={pointB} routePath={routePath} />
    </MapContainer>
  );
}
