"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { ArrowLeft, Users, Route } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import type { LocationValue } from "@/component_items/search/LocationPicker";
import type { TripType } from "./TripDetailsStep";
import { fetchDrivingRoute, type RouteResult } from "@/lib/geo";
import { whatsappUrl } from "@/lib/site";
import { tripTypeLabelKey } from "@/lib/trip";

const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false },
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false },
);
const Polyline = dynamic(
  () => import("react-leaflet").then((m) => m.Polyline),
  { ssr: false },
);
const Marker = dynamic(
  async () => {
    // Leaflet محتاج window، فلازم يتحمّل هنا مش في أول الملف
    await import("@/lib/leaflet-icon-fix");
    return (await import("react-leaflet")).Marker;
  },
  { ssr: false },
);
const FitBoundsOnRoute = dynamic(
  () => import("./FitBoundsOnRoute").then((m) => m.FitBoundsOnRoute),
  { ssr: false },
);
const MapResizeHandler = dynamic(
  () => import("./MapResizeHandler").then((m) => m.MapResizeHandler),
  { ssr: false },
);

const DEFAULT_CENTER: [number, number] = [26.8206, 30.8025];
const DEFAULT_ZOOM = 6;
const OSM_TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const CARTO_TILE_URL =
  "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";

interface TripMapPanelProps {
  tripType: TripType | null;
  pointA: LocationValue | null;
  pointB: LocationValue | null;
  passengers: number;
  onNext: () => void;
  onBack?: () => void;
  nextDisabled?: boolean;
  onDistanceCalculated?: (km: number | null) => void;
}

export function TripMapPanel({
  tripType,
  pointA,
  pointB,
  passengers,
  onNext,
  onBack,
  nextDisabled = false,
  onDistanceCalculated,
}: TripMapPanelProps) {
  const t = useTranslations("Booking");
  const tWhatsApp = useTranslations("WhatsApp");
  const [route, setRoute] = useState<(RouteResult & { key: string }) | null>(
    null,
  );
  const [tileUrl, setTileUrl] = useState(OSM_TILE_URL);
  const [showSelectCarMessage, setShowSelectCarMessage] = useState(false);

  const routeKey =
    pointA && pointB
      ? `${pointA.lat},${pointA.lng};${pointB.lat},${pointB.lng}`
      : null;
  // المسار القديم مايظهرش لو النقط اتغيرت
  const currentRoute = route?.key === routeKey ? route : null;
  const distanceKm = currentRoute?.km ?? null;
  const routePath = currentRoute?.path ?? null;
  const isLoadingRoute = routeKey !== null && currentRoute === null;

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

  const hasRoute = Boolean(pointA && pointB);
  const whatsappMessage =
    tripType && pointA && pointB
      ? tWhatsApp("trip", {
          trip: t(tripTypeLabelKey[tripType]),
          from: pointA.address,
          to: pointB.address,
          passengers,
        })
      : tWhatsApp("general");
  const center: [number, number] = pointA
    ? [pointA.lat, pointA.lng]
    : DEFAULT_CENTER;

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card relative z-0 lg:h-full">
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        {onBack && (
          <button
            onClick={onBack}
            aria-label={t("back")}
            className="absolute start-4 top-4 z-[1000] flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white lg:hidden"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          </button>
        )}
        <p className="shrink-0 text-xs text-muted-foreground">{t("routePreview")}</p>
        <p className="truncate text-sm font-bold text-foreground">
          {tripType ? t(tripTypeLabelKey[tripType]) : t("routePlaceholder")}
        </p>
      </div>

      <div className="relative mt-3 h-80 min-h-0 flex-none lg:h-auto lg:flex-1">
        <MapContainer
          center={center}
          zoom={hasRoute ? 11 : DEFAULT_ZOOM}
          scrollWheelZoom
          className="bg-[#dbe4ea]"
          style={{ height: "100%", width: "100%" }}
        >
          <MapResizeHandler />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url={tileUrl}
            eventHandlers={{
              tileerror: () => {
                if (tileUrl !== CARTO_TILE_URL) setTileUrl(CARTO_TILE_URL);
              },
            }}
          />

          {pointA && <Marker position={[pointA.lat, pointA.lng]} />}
          {pointB && <Marker position={[pointB.lat, pointB.lng]} />}

          {routePath && (
            <Polyline
              positions={routePath}
              pathOptions={{ color: "#c9a96e", weight: 4 }}
            />
          )}

          {hasRoute && pointA && pointB && (
            <FitBoundsOnRoute
              pointA={pointA}
              pointB={pointB}
              routePath={routePath}
            />
          )}
        </MapContainer>

        {!hasRoute && (
          <div className="absolute inset-x-0 bottom-3 z-[1000] flex justify-center">
            <span className="rounded-full bg-black/70 px-4 py-2 text-xs text-white backdrop-blur-sm">
              {t("completeTripToSeeRoute")}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border px-4 py-3">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Route className="h-3.5 w-3.5 text-brand" />
          {t("estimatedDistance")}
        </span>
        <span className="text-sm font-bold text-foreground">
          {isLoadingRoute
            ? "..."
            : distanceKm !== null
              ? t("distanceKm", { km: distanceKm })
              : "—"}
        </span>
      </div>

      <div className="flex items-center gap-3 border-t border-border px-4 py-3">
        <a
          href={whatsappUrl(whatsappMessage)}
          aria-label="WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success hover:bg-success/20"
        >
          <FaWhatsapp className="h-4 w-4" />
        </a>

        <button
          type="button"
          disabled={nextDisabled}
          onClick={() => {
            setShowSelectCarMessage(true);
            onNext();
          }}
          className="flex-1 rounded-xl border border-border py-2.5 text-sm font-bold text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
        >
          {t("next")}
        </button>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5 text-muted-foreground/70" />
          {t("passengersCount", { count: passengers })}
        </div>
      </div>

      {showSelectCarMessage && (
        <div className="border-t border-border px-4 py-3">
          <p className="text-center text-sm font-bold text-brand">
            {t("selectSuitableCar")}
          </p>
        </div>
      )}
    </div>
  );
}
