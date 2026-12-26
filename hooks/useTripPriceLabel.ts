import { useTranslations } from "next-intl";
import type { TripQuote } from "@/lib/pricing";

/** الكلام اللي جنب السعر: "لمدة 4 ساعات" أو "لمشوار الوصول" */
export function useTripPriceLabel() {
  const t = useTranslations("CarCard");

  return ({ hours, basis }: TripQuote) =>
    hours === null
      ? t(`priceUnit_${basis}`)
      : t("priceUnitHours", { hours });
}
