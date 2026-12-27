import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, BedDouble, CarFront, Plane } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SHOW_SOCIAL_PROOF } from "@/lib/site";

const services = [
  { key: "airportPickup", nav: "fastTrack", icon: Plane, href: "/feature/fast-track" },
  { key: "privateDriver", nav: "limousine", icon: CarFront, href: "/feature/lemozeen" },
  { key: "curatedStays", nav: "stays", icon: BedDouble, href: "/feature/stays" },
] as const;

export default function TravelHero() {
  const t = useTranslations("TravelHero");
  const tNav = useTranslations("Nav");

  return (
    <section>
      <div className="relative isolate flex min-h-[34rem] items-center overflow-hidden bg-[#0b1e3d] pb-28 pt-16 text-white md:min-h-[38rem] md:pb-36">
        <Image
          src="/image/hero_2.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        {/* التظليل من ناحية النص عشان الصورة تفضل واضحة في الناحية التانية */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1e3d]/90 via-[#0b1e3d]/60 to-[#0b1e3d]/10 rtl:bg-gradient-to-l" />

        <div className="container-page">
          <div className="max-w-xl">
            <p className="font-semibold text-[#e6cd9c]">{t("eyebrow")}</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.2] md:text-6xl md:leading-[1.2]">
              {t("titleLine1")}
              <br />
              <span className="text-[#e6cd9c]">{t("titleHighlight")}</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">
              {t("description")}
            </p>
            <Link
              href="/feature/lemozeen"
              className="mt-8 inline-flex h-13 items-center gap-2 rounded-lg bg-primary px-7 font-bold text-primary-foreground transition-colors hover:bg-[#d8bc86]"
            >
              {t("cta")}
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page relative z-10 -mt-20">
        <div className="grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5 md:grid-cols-3 md:divide-x md:divide-y-0">
          {services.map(({ key, nav, icon: Icon, href }) => (
            <Link
              key={key}
              href={href}
              className="group flex items-start gap-4 p-5 transition-colors hover:bg-muted/60 md:p-7"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-brand">
                <Icon className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold">{tNav(nav)}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {t(`services.${key}`)}
                </span>
              </span>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          ))}
        </div>
        {SHOW_SOCIAL_PROOF && (
          <p className="mt-5 text-center text-sm text-muted-foreground">
            {t("sinceStat")}
          </p>
        )}
      </div>
    </section>
  );
}
