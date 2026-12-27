"use client";

import { useTranslations } from "next-intl";
import { CreditCard, Wallet, Banknote } from "lucide-react";

export type PaymentMethod = "card" | "wallet" | "cash";

const methods = [
  { value: "cash", icon: Banknote, label: "payByCash" },
  { value: "wallet", icon: Wallet, label: "payByWallet" },
  { value: "card", icon: CreditCard, label: "payByCard" },
] as const;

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
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
      {methods.map(({ value: option, icon: Icon, label }) => {
        const isSelected = value === option;
        const isDisabled = disabledMethods.includes(option);
        return (
          <button
            key={option}
            type="button"
            disabled={isDisabled}
            aria-pressed={isSelected}
            onClick={() => onChange(option)}
            className={`flex items-center gap-4 rounded-2xl p-4 text-start transition-colors sm:flex-col sm:items-start sm:gap-3 ${
              isSelected
                ? "bg-night text-white dark:bg-gold dark:text-night"
                : isDisabled
                  ? "cursor-not-allowed border border-dashed border-border text-muted-foreground"
                  : "bg-muted hover:bg-secondary"
            }`}
          >
            <Icon
              className={`h-6 w-6 shrink-0 ${
                isSelected
                  ? "text-gold dark:text-night"
                  : isDisabled
                    ? ""
                    : "text-brand"
              }`}
            />
            <span className="min-w-0">
              <span className="block font-semibold">{t(label)}</span>
              <span
                className={`mt-0.5 block text-sm ${
                  isSelected
                    ? "text-white/80 dark:text-night/80"
                    : "text-muted-foreground"
                }`}
              >
                {t(isDisabled ? "comingSoon" : `${label}Desc`)}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
