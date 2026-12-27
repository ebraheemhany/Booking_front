"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, Car, Plane } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";

export interface Offer {
  /** صفحة في الموقع أو لينك خارجي (واتساب) */
  href: string;
  image: string;
  badgeLabel: string;
  title: string;
  subtitle: string;
  /** كود المطار، ومن غيره الطرف ده بيبقى مشوار بالسيارة */
  from?: string;
  to?: string;
  priceFrom: number;
  priceUnit: string;
  ctaLabel: string;
}

/** عرض المطار على شكل بطاقة صعود الطيارة */
export function OfferCard({
  image,
  badgeLabel,
  title,
  subtitle,
  from,
  to,
  priceFrom,
  priceUnit,
  ctaLabel,
  href,
}: Offer) {
  const t = useTranslations("Common");
  const { formattedPrice, currency } = useConvertedPrice(priceFrom);
  const isExternal = href.startsWith("https://");

  const stop = (code?: string) =>
    code ? (
      <span className="font-sans text-3xl font-bold tracking-wide">
        {code}
      </span>
    ) : (
      <Car className="h-8 w-8" />
    );

  return (
    <Link
      href={href}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex flex-col rounded-3xl bg-card text-card-foreground transition-transform duration-300 hover:-translate-y-1 sm:flex-row"
    >
      <div className="relative h-36 shrink-0 overflow-hidden rounded-t-3xl sm:h-auto sm:w-36 sm:rounded-s-3xl sm:rounded-e-none">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 144px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1 p-5 sm:p-6">
        <p className="text-sm text-muted-foreground">{badgeLabel}</p>
        <div
          aria-hidden="true"
          className="mt-3 flex items-center gap-3 text-brand"
        >
          {stop(from)}
          <span className="flex-1 border-t-2 border-dashed border-gold" />
          <Plane className="h-5 w-5 rotate-45 text-gold rtl:-rotate-135" />
          <span className="flex-1 border-t-2 border-dashed border-gold" />
          {stop(to)}
        </div>
        <h3 className="mt-4 text-lg leading-snug">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>

      {/* كعب البطاقة، والنصين المقصوصين بلون خلفية القسم */}
      <div className="relative flex items-center justify-between gap-3 border-t-2 border-dashed border-border p-5 sm:w-38 sm:flex-col sm:items-start sm:border-t-0 sm:border-s-2 sm:px-5 sm:py-6">
        <span className="absolute -top-3 -start-3 h-6 w-6 rounded-full bg-secondary dark:bg-background" />
        <span className="absolute -top-3 -end-3 h-6 w-6 rounded-full bg-secondary dark:bg-background sm:-start-3 sm:end-auto sm:top-auto sm:-bottom-3" />
        <p className="text-sm text-muted-foreground">
          {t("from")}
          <span className="block text-2xl font-bold text-card-foreground">
            {formattedPrice}
          </span>
          {currency} / {priceUnit}
        </p>
        <span className="flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:underline">
          {ctaLabel}
          <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
        </span>
      </div>
    </Link>
  );
}
