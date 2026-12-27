"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import {
  Bookmark,
  Compass,
  Map as MapIcon,
  MapPin,
  Search,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useCurrentPlace } from "@/hooks/useCurrentPlace";
import { usePlaceSearch } from "@/hooks/usePlaceSearch";
import { reverseGeocode } from "@/lib/geo";
import type { RootState } from "@/store/store";
import { MapPickerDialog } from "./MapPickerDialog";

export interface LocationValue {
  address: string;
  lat: number;
  lng: number;
}

interface LocationPickerProps {
  value: LocationValue | null;
  onChange: (value: LocationValue) => void;
  placeholder?: string;
  label?: string;
  /** من غير أيقونة وبخط أكبر، لما الخانة يبقى ليها علامة جنبها */
  plain?: boolean;
}

export function LocationPicker({
  value,
  onChange,
  placeholder,
  label,
  plain = false,
}: LocationPickerProps) {
  const t = useTranslations("SearchBar");
  const locale = useLocale();
  const savedAddresses = useSelector(
    (state: RootState) => state.profile.addresses,
  );
  const [open, setOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const { query, setQuery, places, searching, error, submit, clear } =
    usePlaceSearch();
  const { locate, locating, locationError } = useCurrentPlace();
  const message = error ?? locationError;

  const handleSelectPlace = (place: LocationValue) => {
    onChange(place);
    clear();
    setOpen(false);
  };

  const handleUseCurrentLocation = () =>
    locate(async (point) => {
      onChange({ address: await reverseGeocode(point, locale), ...point });
      setOpen(false);
    });

  const handleMapConfirm = (loc: LocationValue) => {
    onChange(loc);
    setMapOpen(false);
    setOpen(false);
  };

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          className={`flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-start transition-colors ${
            open ? "ring-2 ring-inset ring-primary" : ""
          }`}
        >
          {!plain && (
            <MapPin className="h-4 w-4 shrink-0 text-muted-foreground/70" />
          )}
          <div className="min-w-0 flex-1">
            <p
              className={`mb-0.5 truncate text-muted-foreground ${plain ? "text-sm" : "text-[11px]"}`}
            >
              {label || t("destination")}
            </p>
            <p
              className={`line-clamp-2 font-bold leading-snug text-foreground ${plain ? "text-base" : "text-xs"}`}
            >
              {value?.address || placeholder || t("destinationPlaceholder")}
            </p>
          </div>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          className="max-h-(--available-height) w-88 max-w-[calc(100vw-1rem)] overflow-y-auto rounded-2xl border-border bg-card p-0 text-foreground"
        >
          <div className="border-b border-border p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                submit();
              }}
              className="flex items-center gap-2 rounded-lg bg-muted py-1.5 pe-1.5 ps-3"
            >
              <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
              <Input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("destinationPlaceholder")}
                className="h-auto border-none bg-transparent p-0 text-sm text-foreground shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-0"
              />
              <button
                type="submit"
                disabled={searching || query.trim().length < 2}
                aria-label={t("searchPlace")}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
              >
                <Search
                  className={`h-4 w-4 ${searching ? "animate-pulse" : ""}`}
                />
              </button>
            </form>
            {message && (
              <p role="alert" className="mt-2 text-xs text-destructive">
                {message}
              </p>
            )}
          </div>

          <div className="flex flex-col divide-y divide-border">
            {places.map((place) => (
              <button
                key={`${place.lat},${place.lng}`}
                onClick={() => handleSelectPlace(place)}
                className="flex items-start gap-3 px-4 py-3 text-start text-sm text-foreground/85 transition-colors hover:bg-muted"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span className="line-clamp-2">{place.address}</span>
              </button>
            ))}
            {/* العناوين المحفوظة في الملف الشخصي */}
            {places.length === 0 &&
              savedAddresses.map(({ id, label: name, location }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectPlace(location)}
                  className="flex items-start gap-3 px-4 py-3 text-start text-sm text-foreground/85 transition-colors hover:bg-muted"
                >
                  <Bookmark className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span className="min-w-0">
                    <span className="block font-semibold">{name}</span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                      {location.address}
                    </span>
                  </span>
                </button>
              ))}
            <button
              onClick={handleUseCurrentLocation}
              disabled={locating}
              className="flex items-center gap-3 px-4 py-3 text-sm text-foreground/85 transition-colors hover:bg-muted disabled:opacity-50"
            >
              <Compass className="h-4 w-4 shrink-0 text-brand" />
              {locating ? t("locating") : t("useCurrentLocation")}
            </button>
            <button
              onClick={() => {
                setMapOpen(true);
                setOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-3 text-sm text-foreground/85 transition-colors hover:bg-muted"
            >
              <MapIcon className="h-4 w-4 shrink-0 text-brand" />
              {t("chooseFromMap")}
            </button>
          </div>
        </PopoverContent>
      </Popover>

      <MapPickerDialog
        open={mapOpen}
        onOpenChange={setMapOpen}
        initialLocation={value}
        title={label}
        onConfirm={handleMapConfirm}
      />
    </>
  );
}
