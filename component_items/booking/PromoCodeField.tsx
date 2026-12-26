"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { BadgePercent, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { applyPromo } from "@/lib/promo";

interface PromoCodeFieldProps {
  appliedCode: string | null;
  check: (code: string) => ReturnType<typeof applyPromo>;
  onChange: (code: string | null) => void;
}

export function PromoCodeField({
  appliedCode,
  check,
  onChange,
}: PromoCodeFieldProps) {
  const t = useTranslations("Payment");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = check(code);
    if (result.ok) {
      onChange(code.trim().toUpperCase());
      setError(null);
    } else {
      setError(t(result.reason));
    }
  };

  if (appliedCode) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl bg-success/10 px-4 py-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-success">
          <BadgePercent className="h-4 w-4 shrink-0" />
          {t("promoApplied", { code: appliedCode })}
        </p>
        <button
          type="button"
          aria-label={t("promoRemove")}
          onClick={() => {
            onChange(null);
            setCode("");
          }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-success hover:bg-success/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label
        htmlFor="promo-code"
        className="mb-1.5 block text-xs font-bold text-muted-foreground"
      >
        {t("promoLabel")}
      </label>
      <div className="flex gap-2">
        <Input
          id="promo-code"
          dir="ltr"
          autoComplete="off"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError(null);
          }}
          aria-invalid={error !== null}
          className="h-11 flex-1 border-border bg-muted uppercase"
        />
        <Button
          type="submit"
          variant="outline"
          disabled={!code.trim()}
          className="h-11 px-5 font-bold"
        >
          {t("promoApply")}
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
