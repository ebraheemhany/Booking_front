"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CarouselApi } from "@/components/ui/carousel";

function useSnap(api: CarouselApi) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};
      api.on("select", onChange);
      api.on("reInit", onChange);
      return () => {
        api.off("select", onChange);
        api.off("reInit", onChange);
      };
    },
    [api],
  );
  const selected = useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const count = useSyncExternalStore(
    subscribe,
    () => api?.scrollSnapList().length ?? 0,
    () => 0,
  );
  return { selected, count };
}

const arrowClass =
  "flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:border-primary disabled:opacity-35 disabled:hover:border-border";

/** أسهم ونقط التنقل. بتختفي لو كل العناصر ظاهرة. */
export function CarouselDots({ api }: { api: CarouselApi }) {
  const t = useTranslations("Common");
  const { selected, count } = useSnap(api);
  if (count < 2) return null;

  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      <button
        type="button"
        onClick={() => api?.scrollPrev()}
        disabled={selected === 0}
        aria-label={t("goToSlide", { number: Math.max(1, selected) })}
        className={arrowClass}
      >
        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
      </button>

      <div className="flex items-center gap-2">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => api?.scrollTo(index)}
            aria-label={t("goToSlide", { number: index + 1 })}
            aria-current={index === selected ? "true" : undefined}
            className={`h-2 rounded-full transition-all ${
              index === selected ? "w-6 bg-primary" : "w-2 bg-foreground/20"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => api?.scrollNext()}
        disabled={selected === count - 1}
        aria-label={t("goToSlide", { number: Math.min(count, selected + 2) })}
        className={arrowClass}
      >
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
      </button>
    </div>
  );
}
