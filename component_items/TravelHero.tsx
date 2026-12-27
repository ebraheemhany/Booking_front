import { useTranslations } from "next-intl";
import { HeroSlides } from "./HeroSlides";
import { HomeBooking } from "./HomeBooking";

export default function TravelHero() {
  const t = useTranslations("TravelHero");

  return (
    <section className="relative isolate flex flex-col justify-end overflow-clip text-white md:min-h-[min(40rem,80svh)]">
      <div className="container-page pb-6 pt-28 md:pt-32">
        <h1 className="text-4xl leading-[1.15] md:text-5xl lg:text-6xl rtl:leading-[1.35]">
          {t("titleLine1")} {t("titleHighlight")}
        </h1>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <p className="max-w-xl leading-relaxed text-white/90 md:text-lg">
            {t("description")}
          </p>
          <HeroSlides />
        </div>
      </div>
      <div className="container-page pb-6 md:pb-8">
        <HomeBooking />
      </div>
    </section>
  );
}
