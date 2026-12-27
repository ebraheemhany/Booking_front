"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { BadgePercent, X } from "lucide-react";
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
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 py-2 ps-4 pe-2">
        <p className="flex items-center gap-2 font-semibold text-gold">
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
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="promo-code" className="mb-2 block text-sm text-white/80">
        {t("promoLabel")}
      </label>
      <div className="flex rounded-full bg-white/10 p-1.5 focus-within:ring-2 focus-within:ring-gold">
        <input
          id="promo-code"
          dir="ltr"
          autoComplete="off"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError(null);
          }}
          aria-invalid={error !== null}
          className="min-w-0 flex-1 bg-transparent px-4 font-semibold text-white uppercase outline-hidden"
        />
        <button
          type="submit"
          disabled={!code.trim()}
          className="h-10 shrink-0 rounded-full px-5 font-semibold text-gold transition-colors enabled:bg-gold enabled:text-night"
        >
          {t("promoApply")}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm font-semibold text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}
