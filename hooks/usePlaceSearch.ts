import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { LocationValue } from "@/component_items/search/LocationPicker";

const MIN_LENGTH = 2;

/** بحث عن مكان في مصر: اقتراحات أثناء الكتابة، وEnter بيعمل بحث أوسع */
export function usePlaceSearch() {
  const t = useTranslations("SearchBar");
  const locale = useLocale();
  const [query, setQueryState] = useState("");
  const [places, setPlaces] = useState<LocationValue[]>([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const request = useRef<AbortController | null>(null);

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    request.current?.abort();
  };
  useEffect(() => cancel, []);

  const run = async (
    endpoint: "places" | "geocode",
    text: string,
  ): Promise<void> => {
    cancel();
    const controller = new AbortController();
    request.current = controller;
    setSearching(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/${endpoint}?q=${encodeURIComponent(text)}&locale=${locale}`,
        { signal: controller.signal },
      );
      if (!res.ok) throw new Error(`Search failed: ${res.status}`);
      const { results = [] }: { results?: LocationValue[] } = await res.json();
      if (controller.signal.aborted) return;
      setPlaces(results);
      if (results.length === 0) setError(t("noPlaces"));
    } catch {
      if (controller.signal.aborted) return;
      // خدمة الاقتراحات واقعة: نجرب البحث العادي قبل ما نقول إنه مش شغال
      if (endpoint === "places") return run("geocode", text);
      setPlaces([]);
      setError(t("searchFailed"));
    }
    setSearching(false);
  };

  const setQuery = (value: string) => {
    setQueryState(value);
    setError(null);
    cancel();
    const text = value.trim();
    if (text.length < MIN_LENGTH) {
      setPlaces([]);
      setSearching(false);
      return;
    }
    timer.current = setTimeout(() => run("places", text), 350);
  };

  const submit = () => {
    const text = query.trim();
    if (text.length >= MIN_LENGTH) run("geocode", text);
  };

  const clear = () => {
    cancel();
    setQueryState("");
    setPlaces([]);
    setError(null);
    setSearching(false);
  };

  return { query, setQuery, places, searching, error, submit, clear };
}
