"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";
import { Link } from "@/i18n/navigation";

const PROMO_CODE = "WELCOME10";

export function SignInBanner() {
  const t = useTranslations("SignInBanner");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // المتصفح رفض النسخ (مثلاً http) — الكود ظاهر والمستخدم يقدر ينسخه بنفسه
    }
  }

  return (
    <section className="container-page pb-16 md:pb-24">
      <div className="flex flex-col gap-8 rounded-2xl border border-primary/40 bg-primary/10 p-6 md:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand">{t("eyebrow")}</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            {t("titleLine1")}{" "}
            <span className="text-brand">{t("titlePercent")}</span>
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <button
            type="button"
            onClick={handleCopy}
            className="flex h-12 items-center justify-center gap-2.5 rounded-lg border border-dashed border-primary bg-card px-5 text-sm transition-colors hover:bg-muted"
          >
            <span className="text-muted-foreground" aria-live="polite">
              {copied ? t("copied") : t("useCodeLabel")}
            </span>
            <span className="font-bold tracking-wide">{PROMO_CODE}</span>
            {copied ? (
              <Check className="h-4 w-4 text-success" />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
          <Link
            href="/feature/register"
            className="flex h-12 items-center justify-center rounded-lg bg-primary px-6 font-bold text-primary-foreground transition-colors hover:bg-primary/85"
          >
            {t("createAccount")}
          </Link>
        </div>
      </div>
    </section>
  );
}
