"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useTranslations } from "next-intl";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import type { RoomOption } from "./HotelCard";
import { Button } from "@/components/ui/button";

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
  note,
  isSelected,
  disabled,
  onSelect,
}: {
  label: string;
  price: number;
  note: string;
  isSelected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  const { formattedPrice, currency, isLoading } = useConvertedPrice(price);

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={isSelected}
      className={`flex-1 rounded-xl border p-3 text-start transition-colors ${
        isSelected
          ? "border-primary bg-primary/15"
          : "border-border enabled:hover:bg-muted"
      } disabled:opacity-50`}
    >
      <p className="mb-1 text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-bold text-foreground">
        {isLoading ? "..." : formattedPrice}
        <span className="ms-1 inline-block text-sm font-normal text-muted-foreground">
          {currency}
        </span>
      </p>
      <p className="mt-1 text-[11px] text-muted-foreground">{note}</p>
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

  return (
    <div
      className={`rounded-2xl border p-4 transition-colors ${
        isSelected ? "border-primary/40" : "border-border"
      }`}
    >
      <h3 className="mb-1 text-base font-bold text-foreground">
        {room.name[locale]}
      </h3>
      <p className="mb-3 text-xs text-muted-foreground">
        {t("roomMeta", {
          size: room.sizeSqm,
          bed: room.bedType[locale],
          guests: room.maxGuests,
        })}
      </p>

      <div className="flex flex-col gap-2 sm:flex-row">
        <PriceOption
          label={t("basePriceLabel")}
          price={room.basePrice}
          note={t("payAtCheckIn")}
          isSelected={isSelected && !withBreakfast}
          disabled={tooSmall}
          onSelect={() => onSelect(false)}
        />
        {room.breakfastPrice !== null && (
          <PriceOption
            label={t("breakfastPriceLabel")}
            price={room.breakfastPrice}
            note={
              room.freeCancellation
                ? t("freeCancellation")
                : t("noFreeCancellation")
            }
            isSelected={isSelected && withBreakfast}
            disabled={tooSmall}
            onSelect={() => onSelect(true)}
          />
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-destructive">
          {tooSmall && t("roomTooSmall", { max: room.maxGuests })}
        </p>
        <Button
          disabled={tooSmall}
          onClick={() => onSelect(withBreakfast)}
          variant={isSelected ? "default" : "outline"}
          className={
            isSelected
              ? "bg-primary font-bold text-primary-foreground hover:bg-primary/90"
              : "border-border bg-transparent text-foreground hover:bg-muted"
          }
        >
          {isSelected ? t("selected") : t("select")}
        </Button>
      </div>
    </div>
  );
}
