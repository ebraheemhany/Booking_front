"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import {
  SlidersHorizontal,
  ArrowUpDown,
  Rows3,
  LayoutGrid,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type SortOption = "featured" | "priceLow" | "priceHigh" | "rating";
export type ViewMode = "grid" | "list";

interface ResultsToolbarProps {
  /** عدد النتائج */
  title?: string;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onOpenFilters: () => void;
  /** الترتيب بالتقييم متاح للفنادق بس */
  showRatingSort?: boolean;
}

const sortLabelKey: Record<SortOption, string> = {
  featured: "sortFeatured",
  priceLow: "sortPriceLow",
  priceHigh: "sortPriceHigh",
  rating: "sortRating",
};

export function ResultsToolbar({
  title,
  sort,
  onSortChange,
  view,
  onViewChange,
  onOpenFilters,
  showRatingSort = false,
}: ResultsToolbarProps) {
  const t = useTranslations("Filters");
  const tCommon = useTranslations("Common");
  const tWhatsApp = useTranslations("WhatsApp");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const keepGridOnSmallScreens = () => {
      if (mediaQuery.matches && view !== "grid") onViewChange("grid");
    };

    keepGridOnSmallScreens();
    mediaQuery.addEventListener("change", keepGridOnSmallScreens);
    return () =>
      mediaQuery.removeEventListener("change", keepGridOnSmallScreens);
  }, [onViewChange, view]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-border pb-5">
      {title && (
        <h2 className="text-3xl leading-snug md:text-4xl md:leading-snug" aria-live="polite">
          {title}
        </h2>
      )}

      <div className={`flex flex-wrap items-center gap-2 ${title ? "" : "flex-1"}`}>
        {/* واتساب */}
        <a
          href={whatsappUrl(tWhatsApp("general"))}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-success/10 text-success transition-colors hover:bg-success/20"
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="h-4 w-4" />
        </a>

        {/* زرار الفلاتر */}
        <Button
          variant="outline"
          onClick={onOpenFilters}
          className="h-11 gap-2 rounded-full px-5"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {t("filters")}
        </Button>

        {!title && <div className="flex-1" />}

        {/* الفرز */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" className="h-11 gap-2 rounded-full px-5" />
            }
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
            {t(sortLabelKey[sort])}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-auto min-w-44"
          >
            {Object.entries(sortLabelKey)
              .filter(([value]) => showRatingSort || value !== "rating")
              .map(([value, key]) => (
              <DropdownMenuItem
                key={value}
                onClick={() => onSortChange(value as SortOption)}
                className="cursor-pointer text-sm hover:bg-muted focus:bg-muted"
              >
                {t(key)}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* تبديل شكل العرض */}
        <div className="hidden items-center gap-1 rounded-full border border-border p-1 sm:flex">
          <button
            type="button"
            aria-label={tCommon("listView")}
            aria-pressed={view === "list"}
            onClick={() => onViewChange("list")}
            className={`flex h-9 w-11 items-center justify-center rounded-full transition-colors ${
              view === "list"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <Rows3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={tCommon("gridView")}
            aria-pressed={view === "grid"}
            onClick={() => onViewChange("grid")}
            className={`flex h-9 w-11 items-center justify-center rounded-full transition-colors ${
              view === "grid"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
