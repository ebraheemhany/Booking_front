"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, Briefcase, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useConvertedPrice } from "@/hooks/useConvertedPrice";

export interface ShowroomCar {
  id: string;
  /** صورة السيارة من غير خلفية */
  cutout: string;
  /** اتجاه مقدمة السيارة في الصورة، عشان تدخل المسرح ماشية لقدام */
  faces: "left" | "right";
  name: string;
  badge: string;
  seats: string;
  luggage: string;
  price: number;
  priceUnit: string;
  ctaLabel: string;
}

function Price({ amount, className }: { amount: number; className?: string }) {
  const { formattedPrice, currency } = useConvertedPrice(amount);
  return (
    <span className={className}>
      {formattedPrice} <span className="text-[0.65em]">{currency}</span>
    </span>
  );
}

/** أماكن ركن مرسومة على الأرض بمنظور، ومكان السيارة المختارة منوّر */
function ParkingBays({ count, active }: { count: number; active: number }) {
  // الخطوط بتضيق ناحية الأفق
  const near = (i: number) => (i / count) * 100;
  const far = (i: number) => 50 + (near(i) - 50) * 0.9;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-x-4 inset-y-0 h-full w-[calc(100%-2rem)] sm:inset-x-6 sm:w-[calc(100%-3rem)] lg:inset-x-8 lg:w-[calc(100%-4rem)] rtl:-scale-x-100"
    >
      <defs>
        <linearGradient id="bay-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcb468" stopOpacity="0.6" />
          <stop offset="1" stopColor="#dcb468" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      {Array.from({ length: count }, (_, i) => (
        <polygon
          key={i}
          points={`${far(i)},0 ${far(i + 1)},0 ${near(i + 1)},100 ${near(i)},100`}
          fill="url(#bay-light)"
          className={`transition-opacity duration-500 ${
            i === active ? "" : "opacity-0"
          }`}
        />
      ))}
      {Array.from({ length: count + 1 }, (_, i) => (
        <line
          key={i}
          x1={far(i)}
          y1="0"
          x2={near(i)}
          y2="100"
          vectorEffect="non-scaling-stroke"
          strokeWidth="2"
          className={`transition-colors duration-500 ${
            i === active || i === active + 1
              ? "stroke-gold"
              : "stroke-white/20"
          }`}
        />
      ))}
    </svg>
  );
}

/** سيارة على المسرح قدام قرص الشمس، وباقي السيارات واقفة على الطريق تحتها */
export function CarShowroom({ cars }: { cars: ShowroomCar[] }) {
  const t = useTranslations("Common");
  const [activeId, setActiveId] = useState(cars[0].id);
  const car = cars.find(({ id }) => id === activeId) ?? cars[0];

  return (
    <>
      <div className="container-page overflow-x-clip">
        <div className="grid grid-cols-1 items-end gap-x-6 gap-y-6 lg:grid-cols-[13rem_1fr_13rem]">
          <div className="relative z-10 lg:col-span-3" aria-live="polite">
            <h3
              key={car.id}
              className="animate-in text-center text-[clamp(2.25rem,10vw,8.5rem)] leading-[1.2] font-bold whitespace-nowrap text-brand dark:text-white duration-700 fade-in"
            >
              <bdi>{car.name}</bdi>
            </h3>
          </div>

          <div className="relative -mt-6 sm:-mt-12 lg:order-2 lg:-mt-16 xl:-mx-16">
            <div
              aria-hidden="true"
              className="absolute bottom-[26%] left-1/2 aspect-square w-[54%] -translate-x-1/2 rounded-full bg-linear-to-b from-[#f0cf8c] to-gold dark:from-[#b98f45] dark:to-[#7d5a22]"
            />
            <div className="relative z-20 mx-auto aspect-[1280/751] max-w-3xl">
              {cars.map(({ id, cutout, faces, name }) => (
                <Image
                  key={id}
                  src={cutout}
                  alt={id === car.id ? name : ""}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className={`object-contain object-bottom ${
                    id === car.id
                      ? `animate-in duration-700 ease-out fade-in ${
                          faces === "right"
                            ? "slide-in-from-left-40"
                            : "slide-in-from-right-40"
                        }`
                      : "invisible"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:order-1 lg:flex-col lg:items-start lg:pb-12">
            <p className="rounded-full bg-night px-4 py-1.5 text-sm font-semibold text-white dark:bg-gold dark:text-night">
              {car.badge}
            </p>
            <p className="flex items-center gap-2">
              <Users className="h-5 w-5 text-brand" />
              {car.seats}
            </p>
            <p className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-brand" />
              {car.luggage}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:order-3 lg:flex-col lg:items-start lg:pb-12">
            <p className="text-sm text-muted-foreground">
              {t("from")}
              <Price
                amount={car.price}
                className="block text-3xl leading-tight font-bold text-foreground lg:text-4xl"
              />
              {car.priceUnit}
            </p>
            <Link
              href={`/feature/lemozeen/${car.id}`}
              className="flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-2 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {car.ctaLabel}
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative mt-20 flow-root bg-night text-white sm:mt-32">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-3 border-t-2 border-dashed border-gold/60 sm:top-5 lg:top-8"
        />
        <div className="container-page relative flow-root">
          <ParkingBays
            count={cars.length}
            active={cars.findIndex(({ id }) => id === car.id)}
          />
          <ul className="relative -mt-8 grid grid-cols-4 sm:-mt-14 lg:-mt-20">
            {cars.map(({ id, cutout, name, price }) => {
              const isActive = id === car.id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(id)}
                    className="group flex h-full w-full flex-col items-center px-2 pb-6 text-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold sm:px-3 sm:pb-9"
                  >
                    <span
                      className={`relative block aspect-[1280/751] w-full max-w-60 origin-bottom transition duration-500 ${
                        isActive
                          ? "scale-110"
                          : "scale-90 brightness-75 group-hover:scale-95 group-hover:brightness-100"
                      }`}
                    >
                      <Image
                        src={cutout}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 28vw, 264px"
                        className="object-contain object-bottom"
                      />
                    </span>
                    <span
                      className={`mt-4 font-heading text-sm leading-snug font-semibold transition-colors sm:mt-6 sm:text-xl lg:text-2xl ${
                        isActive
                          ? "text-white"
                          : "text-white/75 group-hover:text-white"
                      }`}
                    >
                      <bdi>{name}</bdi>
                    </span>
                    <Price
                      amount={price}
                      className={`mt-1.5 text-sm font-semibold whitespace-nowrap transition-colors sm:text-lg ${
                        isActive ? "text-gold" : "text-gold/80"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
