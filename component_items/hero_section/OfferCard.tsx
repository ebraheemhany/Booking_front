"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";

export interface Offer {
  /** صفحة في الموقع أو لينك خارجي (واتساب) */
  href: string;
  image: string;
  badgeLabel: string;
  title: string;
  subtitle?: string;
  rating?: number;
  priceFrom: number;
  priceUnit: string;
  ctaLabel: string;
}

export function OfferCard({
  image,
  badgeLabel,
  title,
  subtitle,
  rating,
  priceFrom,
  priceUnit,
  ctaLabel,
  href,
}: Offer) {
  const t = useTranslations("Common");
  const { formattedPrice, currency } = useConvertedPrice(priceFrom);

  const isExternal = href.startsWith("https://");

  return (
    <Link
      href={href}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-black/5"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute start-3 top-3 rounded-md bg-[#0b1e3d]/85 px-2.5 py-1 text-xs font-semibold text-white">
          {badgeLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-bold leading-snug">
          <bdi>{title}</bdi>
        </h3>

        {rating ? (
          <div className="mt-2 flex gap-0.5" aria-label={`${rating}/5`} role="img">
            {Array.from({ length: rating }, (_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
            ))}
          </div>
        ) : subtitle ? (
          <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-2 pt-5">
          <p className="text-sm text-muted-foreground">
            {t("from")}{" "}
            <span className="block text-lg font-bold text-foreground">
              {formattedPrice}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                {currency} / {priceUnit}
              </span>
            </span>
          </p>
          <span className="sr-only">{ctaLabel}</span>
        </div>
      </div>
    </Link>
  );
}
