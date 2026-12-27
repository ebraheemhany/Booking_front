"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, Copy } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { WELCOME_PROMO } from "@/lib/promo";

// حروف ورقم زي لوحات السيارات في مصر
const [, LETTERS, DIGITS] = WELCOME_PROMO.code.match(/^(\D+)(\d+)$/) ?? [
  "",
  WELCOME_PROMO.code,
  "",
];

export function SignInBanner() {
  const t = useTranslations("SignInBanner");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(WELCOME_PROMO.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // المتصفح رفض النسخ (مثلاً http) — الكود ظاهر والمستخدم يقدر ينسخه بنفسه
    }
  }

  return (
    <section className="relative overflow-x-clip bg-linear-to-b from-night to-[#14606d] text-white">
      {/* الأرض بتغمق لحد ما توصل للطريق */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-night from-30% to-transparent"
      />
      {/* الطريق اللي السيارة واقفة عليه */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-14 bg-night md:h-20"
      >
        <div className="mt-6 border-t-2 border-dashed border-gold/60 md:mt-9" />
      </div>

      <div className="container-page relative grid grid-cols-1 gap-x-10 pt-16 md:pt-24 lg:grid-cols-2 lg:items-end">
        <div className="relative z-10 lg:pb-36">
          <h2 className="text-4xl leading-tight md:text-6xl md:leading-[1.15] rtl:leading-[1.35] rtl:md:leading-[1.3]">
            {t("titleLine1")}{" "}
            <span className="sr-only">{t("titlePercent")}</span>
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-white/85 md:text-lg">
            {t("description")}
          </p>

          <div className="mt-8 flex flex-col items-start gap-6">
            <button
              type="button"
              onClick={handleCopy}
              className="group w-full max-w-md overflow-hidden rounded-xl border-4 border-night bg-white text-night shadow-[0_18px_30px_-12px_rgba(10,42,51,0.55)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span className="flex items-center justify-between bg-night px-4 pt-1 pb-2 text-sm font-semibold text-white">
                <span aria-live="polite">
                  {copied ? t("copied") : t("useCodeLabel")}
                </span>
                {copied ? (
                  <Check className="h-4 w-4 text-gold" />
                ) : (
                  <Copy className="h-4 w-4 text-gold" />
                )}
              </span>
              <span className="sr-only">{WELCOME_PROMO.code}</span>
              <span
                aria-hidden="true"
                dir="ltr"
                className="flex items-stretch font-sans text-[clamp(1.6rem,8vw,2.75rem)] leading-none font-bold"
              >
                <span className="flex flex-1 justify-between px-4 py-4 sm:px-5">
                  {[...LETTERS].map((letter, i) => (
                    <span key={i}>{letter}</span>
                  ))}
                </span>
                <span className="flex items-center gap-1.5 border-s-4 border-night px-4 sm:px-5">
                  {[...DIGITS].map((digit, i) => (
                    <span key={i}>{digit}</span>
                  ))}
                </span>
              </span>
            </button>

            <Link
              href="/feature/register"
              className="flex min-h-13 items-center gap-2 rounded-full bg-gold px-8 py-3 font-semibold text-night transition-opacity hover:opacity-90"
            >
              {t("createAccount")}
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
            </Link>
          </div>
        </div>

        {/* المشهد من ورا لقدام: وهج الغروب، الرقم، الأهرامات، السيارة */}
        <div aria-hidden="true" className="relative mt-10 pb-3 md:pb-5 lg:mt-0">
          <div className="absolute -inset-x-1/3 top-0 bottom-[8%] bg-[radial-gradient(closest-side,rgba(232,146,68,0.8),rgba(226,140,70,0.28)_55%,transparent)]" />
          <p
            dir="ltr"
            className="rise-in relative bg-linear-to-b from-[#fbe9bf] to-gold bg-clip-text text-center font-sans text-[clamp(9rem,44vw,20rem)] leading-[0.85] font-extrabold tracking-tighter whitespace-nowrap text-transparent lg:text-[clamp(12rem,20vw,18rem)]"
          >
            {WELCOME_PROMO.percent}%
          </p>
          <Image
            src="/image/cutout-pyramids.webp"
            alt=""
            width={1330}
            height={439}
            sizes="(max-width: 1024px) 130vw, 780px"
            className="relative -mx-[16%] -mt-[14%] h-auto w-[132%] max-w-none"
          />
          <Image
            src="/image/cutout-hyundai-elantra.webp"
            alt=""
            width={1280}
            height={647}
            sizes="(max-width: 1024px) 100vw, 640px"
            className="drive-in relative mx-auto -mt-[23%] h-auto w-full max-w-2xl"
          />
        </div>
      </div>
    </section>
  );
}
