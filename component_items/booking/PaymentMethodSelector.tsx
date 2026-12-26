"use client";

import { useTranslations } from "next-intl";
import { CreditCard, Wallet, Banknote, Check } from "lucide-react";

export type PaymentMethod = "card" | "wallet" | "cash";

const methods: { value: PaymentMethod; icon: React.ElementType }[] = [
  { value: "card", icon: CreditCard },
  { value: "wallet", icon: Wallet },
  { value: "cash", icon: Banknote },
];

const methodLabelKey: Record<PaymentMethod, string> = {
  card: "payByCard",
  wallet: "payByWallet",
  cash: "payByCash",
};
const methodDescKey: Record<PaymentMethod, string> = {
  card: "payByCardDesc",
  wallet: "payByWalletDesc",
  cash: "payByCashDesc",
};

interface PaymentMethodSelectorProps {
  value: PaymentMethod;
  onChange: (value: PaymentMethod) => void;
  /** طرق ظاهرة بس لسه مش متاحة */
  disabledMethods?: PaymentMethod[];
}

export function PaymentMethodSelector({
  value,
  onChange,
  disabledMethods = [],
}: PaymentMethodSelectorProps) {
  const t = useTranslations("Payment");

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      {methods.map(({ value: optionValue, icon: Icon }, i) => {
        const isSelected = value === optionValue;
        const isDisabled = disabledMethods.includes(optionValue);
        return (
          <button
            key={optionValue}
            type="button"
            disabled={isDisabled}
            aria-pressed={isSelected}
            onClick={() => onChange(optionValue)}
            className={`flex w-full items-center justify-between px-4 py-3.5 text-start transition-colors ${
              i > 0 ? "border-t border-border" : ""
            } ${isSelected ? "bg-primary/15" : "enabled:hover:bg-muted"} disabled:cursor-not-allowed`}
          >
            <div
              className={`flex items-center gap-3 ${isDisabled ? "opacity-50" : ""}`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  isSelected
                    ? "bg-primary/15 text-brand"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p
                  className={`text-sm font-bold ${isSelected ? "text-brand" : "text-foreground"}`}
                >
                  {t(methodLabelKey[optionValue])}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t(methodDescKey[optionValue])}
                </p>
              </div>
            </div>
            {isDisabled && (
              <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                {t("comingSoon")}
              </span>
            )}
            {isSelected && (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                <Check className="h-3 w-3 text-primary-foreground" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
