"use client";

import { useTranslations } from "next-intl";
import { CalendarCheck, CalendarX, Check } from "lucide-react";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import type { RoomOption } from "./HotelCard";

interface RoomListItemProps {
  room: RoomOption;
  isSelected: boolean;
  withBreakfast: boolean;
  /** عدد الضيوف المختار، والغرفة الأصغر منه مابتتختارش */
  guests: number;
  onSelect: (withBreakfast: boolean) => void;
}

function PriceOption({
  label,
  price,
  isSelected,
  disabled,
  onSelect,
}: {
  label: string;
  price: number;
  isSelected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  const t = useTranslations("Hotels");
  const { formattedPrice, currency, isLoading } = useConvertedPrice(price);
  const soft = isSelected
    ? "text-white/80 dark:text-night/80"
    : "text-muted-foreground";

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={isSelected}
      className={`flex flex-1 items-center justify-between gap-3 rounded-2xl p-4 text-start transition-colors disabled:opacity-50 ${
        isSelected
          ? "bg-night text-white dark:bg-gold dark:text-night"
          : "bg-muted enabled:hover:bg-secondary"
      }`}
    >
      <span>
        <span className={`block ${soft}`}>{label}</span>
        <span className="mt-1 block text-2xl font-bold">
          {isLoading ? "..." : formattedPrice}{" "}
          <span className={`text-sm font-normal ${soft}`}>
            {currency} {t("perNight")}
          </span>
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
          isSelected
            ? "bg-gold text-night dark:bg-night dark:text-gold"
            : "border-2 border-border"
        }`}
      >
        {isSelected && <Check className="h-4 w-4" />}
      </span>
    </button>
  );
}

export function RoomListItem({
  room,
  isSelected,
  withBreakfast,
  guests,
  onSelect,
}: RoomListItemProps) {
  const tooSmall = room.maxGuests < guests;
  const t = useTranslations("Hotels");
  const locale = useContentLocale();
  const CancelIcon = room.freeCancellation ? CalendarCheck : CalendarX;

  return (
    <article className="rounded-3xl border border-border bg-card p-4 sm:p-6">
      <h3 className="text-2xl leading-snug">{room.name[locale]}</h3>
      <p className="mt-1 text-muted-foreground">
        {t("roomMeta", {
          size: room.sizeSqm,
          bed: room.bedType[locale],
          guests: room.maxGuests,
        })}
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm">
        <CancelIcon className="h-4 w-4 shrink-0 text-brand" />
        {t(room.freeCancellation ? "freeCancellation" : "noFreeCancellation")}
      </p>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <PriceOption
          label={t("basePriceLabel")}
          price={room.basePrice}
          isSelected={isSelected && !withBreakfast}
          disabled={tooSmall}
          onSelect={() => onSelect(false)}
        />
        {room.breakfastPrice !== null && (
          <PriceOption
            label={t("breakfastPriceLabel")}
            price={room.breakfastPrice}
            isSelected={isSelected && withBreakfast}
            disabled={tooSmall}
            onSelect={() => onSelect(true)}
          />
        )}
      </div>
      {tooSmall && (
        <p className="mt-3 text-sm font-semibold text-destructive">
          {t("roomTooSmall", { max: room.maxGuests })}
        </p>
      )}
    </article>
  );
}
