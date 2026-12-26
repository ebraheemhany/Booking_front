"use client";

import { useConvertedPrice } from "@/hooks/useConvertedPrice";

/** المبلغ بعملة العميل، وتحته الأصل بالجنيه لأن الدفع بيتم بيه */
export function BookingPrice({ total }: { total: number }) {
  const { formattedPrice, currency, isLoading } = useConvertedPrice(total);

  return (
    <span className="text-xl font-bold text-foreground">
      {isLoading ? "..." : formattedPrice}{" "}
      <span className="text-sm font-normal text-muted-foreground">
        {currency}
      </span>
      {currency !== "EGP" && (
        <span className="block text-end text-xs font-normal text-muted-foreground">
          {total.toLocaleString("en-US")} EGP
        </span>
      )}
    </span>
  );
}
