"use client";

import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { CreditCard } from "lucide-react";
import { formatCardNumber, formatExpiry, toDigits } from "@/lib/digits";

export interface CardDetails {
  number: string;
  name: string;
  expiry: string;
  cvc: string;
}

interface CardPaymentFormProps {
  value: CardDetails;
  onChange: (value: CardDetails) => void;
}

export function CardPaymentForm({ value, onChange }: CardPaymentFormProps) {
  const t = useTranslations("Payment");

  const update = (patch: Partial<CardDetails>) =>
    onChange({ ...value, ...patch });

  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1.5 block text-xs text-muted-foreground">
          {t("cardNumber")}
        </label>
        <div className="relative">
          <CreditCard className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
          <Input
            value={value.number}
            onChange={(e) =>
              update({ number: formatCardNumber(e.target.value) })
            }
            placeholder="0000 0000 0000 0000"
            maxLength={19}
            inputMode="numeric"
            autoComplete="cc-number"
            dir="ltr"
            className="border-border bg-muted ps-10 text-sm rtl:pe-10 rtl:ps-3 text-foreground placeholder:text-muted-foreground/70"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs text-muted-foreground">
          {t("cardholderName")}
        </label>
        <Input
          value={value.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder={t("cardholderNamePlaceholder")}
          autoComplete="cc-name"
          className="border-border bg-muted text-sm text-foreground placeholder:text-muted-foreground/70"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-xs text-muted-foreground">
            {t("expiry")}
          </label>
          <Input
            value={value.expiry}
            onChange={(e) => update({ expiry: formatExpiry(e.target.value) })}
            placeholder="MM/YY"
            maxLength={5}
            inputMode="numeric"
            autoComplete="cc-exp"
            dir="ltr"
            className="border-border bg-muted text-sm text-foreground placeholder:text-muted-foreground/70"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-muted-foreground">
            CVC
          </label>
          <Input
            value={value.cvc}
            onChange={(e) =>
              update({ cvc: toDigits(e.target.value).slice(0, 4) })
            }
            placeholder="123"
            maxLength={4}
            inputMode="numeric"
            autoComplete="cc-csc"
            dir="ltr"
            className="border-border bg-muted text-sm text-foreground placeholder:text-muted-foreground/70"
          />
        </div>
      </div>
    </div>
  );
}
