"use client";

import { TileLayer } from "react-leaflet";

/** خرايط OpenStreetMap من غير مفتاح. ألوان مسار من map-tiles في globals.css */
export function MapTiles() {
  return (
    <TileLayer
      className="map-tiles"
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
  );
}
