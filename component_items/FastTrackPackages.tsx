"use client";

import { useTranslations } from "next-intl";
import { ArrowRight, Check, Plane } from "lucide-react";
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
    <article className="flex flex-col rounded-3xl bg-card shadow-[0_24px_50px_-24px_rgba(10,42,51,0.45)]">
      {/* رأس بطاقة الصعود */}
      <div
        className={`rounded-t-3xl px-7 pt-6 pb-7 ${
          item.featured ? "bg-gold text-night" : "bg-night text-white"
        }`}
      >
        <div
          aria-hidden="true"
          className={`flex items-center gap-3 ${item.featured ? "" : "text-gold"}`}
        >
          <span className="font-sans text-xl font-bold tracking-wide">CAI</span>
          <span className="flex-1 border-t-2 border-dashed border-current/60" />
          <Plane className="h-5 w-5 rotate-45 rtl:-rotate-135" />
        </div>
        <h2 className="mt-4 text-4xl leading-snug">{item.name[locale]}</h2>
        <p className={`mt-1 leading-relaxed ${item.featured ? "" : "text-white/80"}`}>
          {item.description[locale]}
        </p>
      </div>

      <div className="flex-1 px-7 py-7">
        {item.featured && (
          <p className="mb-4 font-semibold text-brand">{copy.popular}</p>
        )}
        <ul className="space-y-3.5">
          {item.features.map((feature) => (
            <li key={feature.en} className="flex items-start gap-3">
              <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
              {feature[locale]}
            </li>
          ))}
        </ul>
      </div>

      {/* كعب البطاقة */}
      <div className="relative border-t-2 border-dashed border-border px-7 pt-6 pb-7">
        <span className="absolute -top-3.5 -start-3.5 h-7 w-7 rounded-full bg-background" />
        <span className="absolute -top-3.5 -end-3.5 h-7 w-7 rounded-full bg-background" />
        <p className="text-sm text-muted-foreground">
          {copy.from}
          <span className="block text-4xl leading-tight font-bold text-foreground">
            {formattedPrice}{" "}
            <span className="text-lg font-semibold">{currency}</span>
          </span>
          {item.priceUnit[locale]}
        </p>
        <a
          href={whatsappUrl(
            tWhatsApp("offer", {
              offer: `${copy.message}: ${item.name[locale]}`,
            }),
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 flex min-h-13 items-center justify-center gap-2 rounded-full font-semibold transition-opacity hover:opacity-90 ${
            item.featured
              ? "bg-primary text-primary-foreground"
              : "bg-night text-white dark:bg-white dark:text-night"
          }`}
        >
          <FaWhatsapp className="h-5 w-5" />
          {copy.cta}
        </a>
      </div>
    </article>
  );
}

/** كروت الباقات، بتطلع فوق الحافة السفلية لرأس الصفحة */
export function FastTrackPackages() {
  const copy = fastTrackCopy[useContentLocale()];

  return (
    <section className="container-page relative z-10 -mt-12 pb-16 md:pb-24">
      <div className="grid gap-7 lg:grid-cols-3">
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
