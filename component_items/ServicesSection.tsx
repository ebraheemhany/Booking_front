import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "./SectionHeader";

const services = [
  {
    key: "privateDriver",
    nav: "limousine",
    image: "/image/hero_car.webp",
    href: "/feature/lemozeen",
    className: "min-h-96 lg:col-span-3 lg:row-span-2 lg:min-h-[42rem]",
    position: "object-[72%_50%]",
  },
  {
    key: "airportPickup",
    nav: "fastTrack",
    image: "/image/air_1.jpg",
    href: "/feature/fast-track",
    className: "min-h-80 lg:col-span-2",
    position: "object-[50%_40%]",
  },
  {
    key: "curatedStays",
    nav: "stays",
    image: "/image/hotal_2.jpg",
    href: "/feature/stays",
    className: "min-h-80 lg:col-span-2",
    position: "object-center",
  },
] as const;

export function ServicesSection() {
  const t = useTranslations("HomeOffers");
  const tHero = useTranslations("TravelHero");
  const tNav = useTranslations("Nav");

  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeader title={t("title")} />
      <div className="grid gap-4 md:gap-5 lg:grid-cols-5">
        {services.map(({ key, nav, image, href, className, position }) => (
          <Link
            key={key}
            href={href}
            className={`group relative flex items-end overflow-hidden rounded-3xl text-white ${className}`}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] ${position}`}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <span className="relative flex w-full items-end justify-between gap-4 p-6 md:p-8">
              <span>
                <span className="block font-heading text-3xl font-semibold md:text-4xl">
                  {tNav(nav)}
                </span>
                <span className="mt-2 block max-w-sm leading-relaxed text-white/90">
                  {tHero(`services.${key}`)}
                </span>
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-night transition-colors group-hover:bg-gold">
                <ArrowRight className="h-5 w-5 rtl:rotate-180" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
