"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import { LocateFixed, MapPin, Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { popularPlaces } from "@/data/popularPlaces";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useCurrentPlace } from "@/hooks/useCurrentPlace";
import { usePlaceSearch } from "@/hooks/usePlaceSearch";
import { reverseGeocode, type GeoPoint } from "@/lib/geo";
import type { LocationValue } from "./LocationPicker";

const PickerMap = dynamic(() => import("@/component_items/map/PickerMap"), {
  ssr: false,
});

const CAIRO: GeoPoint = { lat: 30.0444, lng: 31.2357 };

interface MapPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialLocation: LocationValue | null;
  /** اسم الخانة اللي المكان بيتحدد لها */
  title?: string;
  onConfirm: (loc: LocationValue) => void;
}

export function MapPickerDialog({
  open,
  onOpenChange,
  ...body
}: MapPickerDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* التركيز على زرار الإغلاق عشان الكيبورد مايغطيش الخريطة على الموبايل */}
      <DialogContent
        showCloseButton={false}
        initialFocus={closeRef}
        className="flex h-dvh max-w-5xl flex-col gap-0 overflow-hidden rounded-none border-0 bg-card p-0 text-foreground sm:h-[min(46rem,90dvh)] sm:w-[calc(100%-2rem)] sm:rounded-3xl"
      >
        <PickerBody
          {...body}
          closeRef={closeRef}
          onClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

function PickerBody({
  initialLocation,
  title,
  onConfirm,
  onClose,
  closeRef,
}: Omit<MapPickerDialogProps, "open" | "onOpenChange"> & {
  onClose: () => void;
  closeRef: React.Ref<HTMLButtonElement>;
}) {
  const t = useTranslations("SearchBar");
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const contentLocale = useContentLocale();
  const [picked, setPicked] = useState<LocationValue | null>(initialLocation);
  const [target, setTarget] = useState<GeoPoint | null>(null);
  const [moving, setMoving] = useState(false);
  const [loadingAddress, setLoadingAddress] = useState(false);
  const { query, setQuery, places, searching, error, submit, clear } =
    usePlaceSearch();
  const { locate, locating, locationError } = useCurrentPlace();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const request = useRef(0);
  /** تغيير حجم الخريطة بيبعت moveend من غير ما المكان يتغير */
  const moved = useRef(false);
  /** مكان معروف اسمه (بحث أو اختصار)، فمش محتاجين نسأل عن عنوانه */
  const known = useRef<LocationValue | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const goTo = (place: LocationValue) => {
    known.current = place;
    clear();
    setTarget({ lat: place.lat, lng: place.lng });
    setPicked(place);
    setLoadingAddress(false);
  };

  const handleMoveStart = () => {
    moved.current = true;
    setMoving(true);
    request.current++;
    if (timer.current) clearTimeout(timer.current);
  };

  const handleMoveEnd = (point: GeoPoint) => {
    if (!moved.current) return;
    moved.current = false;
    setMoving(false);
    if (timer.current) clearTimeout(timer.current);
    if (known.current) {
      known.current = null;
      return;
    }
    // من أول ما الخريطة تقف، عشان مايتأكدش عنوان قديم مع مكان جديد
    setLoadingAddress(true);
    const id = ++request.current;
    timer.current = setTimeout(async () => {
      const address = await reverseGeocode(point, locale);
      if (id !== request.current) return;
      setPicked({ address, ...point });
      setLoadingAddress(false);
    }, 400);
  };

  const message = error ?? locationError;
  const busy = moving || loadingAddress;

  return (
    <>
      <div className="flex items-center justify-between gap-4 bg-night px-5 py-4 text-white">
        <DialogTitle className="flex items-center gap-2.5 text-xl font-semibold">
          <MapPin className="h-5 w-5 text-gold" />
          {title ?? t("chooseFromMap")}
        </DialogTitle>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={tCommon("close")}
          className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative isolate min-h-0 flex-1">
        <div className="absolute inset-0 z-0">
          <PickerMap
            initialCenter={initialLocation ?? CAIRO}
            initialZoom={initialLocation ? 15 : 12}
            target={target}
            onMoveStart={handleMoveStart}
            onMoveEnd={handleMoveEnd}
          />
        </div>

        {/* البحث والأماكن المشهورة فوق الخريطة */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 p-3 sm:p-5">
          <div className="pointer-events-auto mx-auto max-w-xl overflow-hidden rounded-2xl bg-card shadow-[0_12px_32px_-8px_rgba(10,42,51,0.45)]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                submit();
              }}
              className="flex h-14 items-center gap-3 ps-5 pe-2"
            >
              <Search
                className={`h-5 w-5 shrink-0 text-brand ${searching ? "animate-pulse" : ""}`}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("destinationPlaceholder")}
                aria-label={t("searchPlace")}
                enterKeyHint="search"
                autoComplete="off"
                className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
              />
              {query && (
                <button
                  type="button"
                  onClick={clear}
                  aria-label={tCommon("close")}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </form>
            {places.length > 0 && (
              <ul className="max-h-64 overflow-y-auto border-t border-border">
                {places.map((place) => (
                  <li key={`${place.lat},${place.lng}`}>
                    <button
                      type="button"
                      onClick={() => goTo(place)}
                      className="flex w-full items-start gap-3 px-5 py-3 text-start transition-colors hover:bg-muted"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {place.address}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {message && (
              <p
                role="alert"
                className="border-t border-border px-5 py-3 text-destructive"
              >
                {message}
              </p>
            )}
          </div>

          {places.length === 0 && (
            <div className="pointer-events-auto mx-auto mt-3 flex max-w-xl gap-2 sm:max-w-3xl overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
              {popularPlaces.map(({ name, lat, lng }) => (
                <button
                  key={name.en}
                  type="button"
                  onClick={() =>
                    goTo({ address: name[contentLocale], lat, lng })
                  }
                  className="h-10 shrink-0 rounded-full bg-night px-4 text-sm font-medium text-white shadow-md transition-colors hover:bg-gold hover:text-night"
                >
                  {name[contentLocale]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* الدبوس ثابت في النص والخريطة بتتحرك تحته */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-10"
        >
          <span className="absolute left-0 h-2 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-night/40 blur-[2px]" />
          <span
            className={`map-pin map-pin-a absolute -top-12 -left-5 transition-transform duration-200 ${moving ? "-translate-y-3" : ""}`}
          >
            <b className="block h-3 w-3 rounded-full bg-night" />
          </span>
        </div>

        <button
          type="button"
          disabled={locating}
          onClick={() =>
            locate((point) => {
              known.current = null;
              setTarget(point);
            })
          }
          className="absolute bottom-5 left-3 z-10 flex h-12 items-center gap-2 rounded-full bg-card px-5 font-semibold shadow-lg transition-colors hover:bg-muted disabled:opacity-60 sm:left-5"
        >
          <LocateFixed
            className={`h-5 w-5 text-brand ${locating ? "animate-pulse" : ""}`}
          />
          {locating ? t("locating") : t("useCurrentLocation")}
        </button>
      </div>

      <div className="flex flex-col gap-4 border-t border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="line-clamp-2 min-h-6 text-base">
          {busy ? (
            <span className="text-muted-foreground">{t("locating")}</span>
          ) : picked ? (
            <span className="font-semibold">{picked.address}</span>
          ) : (
            <span className="text-muted-foreground">{t("moveMapHint")}</span>
          )}
        </p>
        <button
          type="button"
          onClick={() => picked && onConfirm(picked)}
          disabled={busy || !picked}
          className="h-13 shrink-0 rounded-full bg-primary px-9 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-40"
        >
          {t("confirmLocation")}
        </button>
      </div>
    </>
  );
}
