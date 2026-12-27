"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Briefcase, User, Users } from "lucide-react";
import type { CarSpecs } from "@/component_items/cars/CarCard";
import { useContentLocale } from "@/hooks/useContentLocale";

/** السيارة المختارة واقفة على الطريق قدام قرص الشمس، فوق خطوات الحجز */
export function BookingCarStage({
  car,
  title,
  subtitle,
}: {
  car: CarSpecs;
  /** عنوان خطوة بعد اختيار السيارة، بدل اسمها ومواصفاتها */
  title?: string;
  subtitle?: string;
}) {
  const t = useTranslations("Booking");
  const tCar = useTranslations("CarCard");
  const locale = useContentLocale();

  return (
    <section className="relative overflow-clip bg-linear-to-b from-night to-[#14606d] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-12 bg-night md:h-16"
      >
        <div className="mt-5 border-t-2 border-dashed border-gold/60 md:mt-7" />
      </div>

      <div className="container-page relative grid grid-cols-1 items-end gap-x-8 gap-y-10 pt-8 md:grid-cols-[1fr_24rem] md:pt-10 lg:grid-cols-[1fr_28rem]">
        <div
          className={`relative z-10 md:self-center md:pb-16 ${title ? "max-md:pb-10" : ""}`}
        >
          {!title && <p className="text-white/80">{t("selectedCar")}</p>}
          <h1 className="mt-1 text-4xl leading-tight md:text-5xl lg:text-6xl rtl:leading-[1.35]">
            {title ?? <bdi>{car.name[locale]}</bdi>}
          </h1>
          {subtitle && <p className="mt-2 text-lg text-white/85">{subtitle}</p>}
          {!title && (
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-white/85">
              <li className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gold" />
                {tCar("seatsCount", { count: car.seats })}
              </li>
              <li className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-gold" />
                {tCar("luggageCount", { count: car.luggage })}
              </li>
              {car.hasPrivateDriver && (
                <li className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gold" />
                  {tCar("privateDriver")}
                </li>
              )}
            </ul>
          )}
        </div>

        <div
          aria-hidden="true"
          className={`relative mx-auto w-full max-w-88 md:max-w-none ${title ? "max-md:hidden" : ""}`}
        >
          <div className="absolute bottom-[16%] left-1/2 aspect-square w-[56%] -translate-x-1/2 rounded-full bg-linear-to-b from-[#f0cf8c] to-gold" />
          <div className="relative mb-2 aspect-[1280/751] animate-in duration-700 ease-out fade-in slide-in-from-left-16 md:mb-3">
            <Image
              src={car.cutout}
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 768px) 352px, 448px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
