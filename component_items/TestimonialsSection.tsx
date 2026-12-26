"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { CarouselDots } from "./CarouselDots";
import { SectionHeader } from "./SectionHeader";

const reviewKeys = ["sara", "ahmed", "layla", "khalid", "andrew"] as const;

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join(" ");
}

export function TestimonialsSection() {
  const locale = useLocale();
  const t = useTranslations("TestimonialsSection");
  const [api, setApi] = useState<CarouselApi>();

  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} />

      <Carousel
        setApi={setApi}
        opts={{ direction: locale === "ar" ? "rtl" : "ltr", align: "start" }}
      >
        <CarouselContent>
          {reviewKeys.map((key) => (
            <CarouselItem key={key} className="sm:basis-1/2 lg:basis-1/3">
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <div className="flex gap-0.5" role="img" aria-label="5/5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed">
                  {t(`reviews.${key}.text`)}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-brand"
                  >
                    {getInitials(t(`reviews.${key}.name`))}
                  </span>
                  <span>
                    <span className="block text-sm font-bold">
                      {t(`reviews.${key}.name`)}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {t(`reviews.${key}.date`)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselDots api={api} />
      </Carousel>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t("footerNote")}
      </p>
    </section>
  );
}
