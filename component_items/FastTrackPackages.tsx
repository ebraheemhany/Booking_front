"use client";

import { useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  fastTrackCopy,
  fastTrackPackages,
  type FastTrackPackage,
} from "@/data/fastTrackPackages";
import { useContentLocale } from "@/hooks/useContentLocale";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/site";

function PackageCard({ item }: { item: FastTrackPackage }) {
  const locale = useContentLocale();
  const tWhatsApp = useTranslations("WhatsApp");
  const copy = fastTrackCopy[locale];
  const { formattedPrice, currency } = useConvertedPrice(item.priceFrom);

  return (
    <article
      className={`flex flex-col rounded-2xl border bg-card p-6 shadow-xl shadow-black/5 ${
        item.featured ? "border-primary" : "border-border"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">{item.name[locale]}</h2>
        {item.featured && (
          <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-brand">
            {copy.popular}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {item.description[locale]}
      </p>

      <p className="mt-5 text-sm text-muted-foreground">{copy.from}</p>
      <p className="text-3xl font-bold">
        {formattedPrice}{" "}
        <span className="text-sm font-normal text-muted-foreground">
          {currency}
        </span>
      </p>
      <p className="text-sm text-muted-foreground">{item.priceUnit[locale]}</p>

      <ul className="mb-6 mt-5 space-y-3 border-t border-border pt-5 text-sm">
        {item.features.map((feature) => (
          <li key={feature.en} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            {feature[locale]}
          </li>
        ))}
      </ul>

      <a
        href={whatsappUrl(
          tWhatsApp("offer", { offer: `${copy.message}: ${item.name[locale]}` }),
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-auto flex h-12 items-center justify-center gap-2 rounded-xl font-bold transition-colors ${
          item.featured
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border hover:bg-muted"
        }`}
      >
        <FaWhatsapp className="h-5 w-5" />
        {copy.cta}
      </a>
    </article>
  );
}

/** كروت الباقات، بتطلع فوق الحافة السفلية لرأس الصفحة */
export function FastTrackPackages() {
  const copy = fastTrackCopy[useContentLocale()];

  return (
    <section className="container-page relative z-10 -mt-12 pb-16 md:pb-24">
      <div className="grid gap-5 lg:grid-cols-3">
        {fastTrackPackages.map((item) => (
          <PackageCard key={item.id} item={item} />
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        {copy.note}
      </p>
      <Link
        href="/feature/fast-track#cars"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
      >
        {copy.carsLink}
        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
      </Link>
    </section>
  );
}
