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
}

export function LocationPicker({
  value,
  onChange,
  placeholder,
  label,
}: LocationPickerProps) {
  const t = useTranslations("SearchBar");
  const locale = useLocale();
  const savedAddresses = useSelector(
    (state: RootState) => state.profile.addresses,
  );
  const [open, setOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [places, setPlaces] = useState<LocationValue[]>([]);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const text = query.trim();
    if (text.length < 2 || searching) return;
    setSearching(true);
    setLocationError(null);
    try {
      const res = await fetch(
        `/api/geocode?q=${encodeURIComponent(text)}&locale=${locale}`,
      );
      if (!res.ok) throw new Error(`Geocode failed: ${res.status}`);
      const { results = [] }: { results?: LocationValue[] } = await res.json();
      setPlaces(results);
      if (results.length === 0) setLocationError(t("noPlaces"));
    } catch {
      setPlaces([]);
      setLocationError(t("searchFailed"));
    } finally {
      setSearching(false);
    }
  };

  const handleSelectPlace = (place: LocationValue) => {
    onChange(place);
    setPlaces([]);
    setQuery("");
    setOpen(false);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(t("locationNotSupported"));
      return;
    }
    setLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const address = await reverseGeocode(
          { lat: latitude, lng: longitude },
          locale,
        );
        onChange({ address, lat: latitude, lng: longitude });
        setLocating(false);
        setOpen(false);
      },
      () => {
        setLocationError(t("locationDenied"));
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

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
          <MapPin className="h-4 w-4 shrink-0 text-muted-foreground/70" />
          <div className="min-w-0 flex-1">
            <p className="mb-0.5 truncate text-[11px] text-muted-foreground">
              {label || t("destination")}
            </p>
            <p className="line-clamp-2 text-xs font-bold leading-snug text-foreground">
              {value?.address || placeholder || t("destinationPlaceholder")}
            </p>
          </div>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          className="w-80 border-border bg-card p-0 text-foreground"
        >
          <div className="border-b border-border p-3">
            <form
              onSubmit={handleSearch}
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
                <Search className={`h-4 w-4 ${searching ? "animate-pulse" : ""}`} />
              </button>
            </form>
            {locationError && (
              <p className="mt-2 text-xs text-destructive">{locationError}</p>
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
        onConfirm={handleMapConfirm}
      />
    </>
  );
}
