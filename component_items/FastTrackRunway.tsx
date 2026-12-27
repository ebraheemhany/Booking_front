import Image from "next/image";
import { ArrowRight, BaggageClaim, Car, Plane, Signpost, Stamp } from "lucide-react";
import { fastTrackCopy, fastTrackSteps } from "@/data/fastTrackPackages";
import { Link } from "@/i18n/navigation";

const icons = {
  welcome: Signpost,
  passport: Stamp,
  baggage: BaggageClaim,
  car: Car,
};

/** خطوات الاستقبال في المطار: مدرج أوله الطيارة وآخره السيارة */
export function FastTrackRunway({ locale }: { locale: "ar" | "en" }) {
  const copy = fastTrackCopy[locale];

  return (
    <section className="overflow-x-clip bg-secondary py-20 md:py-28 dark:bg-card">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-3xl text-4xl leading-tight text-balance md:text-6xl md:leading-[1.15] rtl:leading-[1.35] rtl:md:leading-[1.3]">
            {copy.stepsTitle}
          </h2>
          <Link
            href="/feature/fast-track/packages"
            className="flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {copy.packagesLink}
            <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
          </Link>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative mt-16 h-24 bg-night md:mt-24 md:h-32 dark:bg-[#05141a]"
      >
        {/* أنوار الحافتين وخط النص */}
        <span className="absolute inset-x-0 top-2 h-1.5 bg-[radial-gradient(circle,var(--color-gold)_2.5px,transparent_3px)] bg-size-[40px_6px]" />
        <span className="absolute inset-x-0 bottom-2 h-1.5 bg-[radial-gradient(circle,var(--color-gold)_2.5px,transparent_3px)] bg-size-[40px_6px]" />
        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.75)_0_44px,transparent_44px_80px)]" />
        <div className="container-page relative h-full">
          {/* خطوط بداية المدرج */}
          <span className="absolute inset-y-5 start-4 w-16 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.85)_0_6px,transparent_6px_14px)] sm:start-6 md:w-24 lg:start-8" />
          <span className="runway-plane absolute top-1/2 start-24 [--dir:1] [--run:16vw] md:start-36 md:[--run:min(100vw-37rem,40rem)] rtl:[--dir:-1]">
            <Plane
              strokeWidth={1}
              className="h-16 w-16 -translate-y-1/2 rotate-45 fill-gold text-gold md:h-24 md:w-24 rtl:-rotate-135"
            />
          </span>
          <Image
            src="/image/cutout-mercedes-c200.webp"
            alt=""
            width={1280}
            height={751}
            sizes="(max-width: 768px) 160px, 300px"
            className="absolute end-0 bottom-3 h-auto w-40 md:bottom-4 md:w-72"
          />
        </div>
      </div>

      <ol className="container-page mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {fastTrackSteps.map(({ id, title, text }) => {
          const Icon = icons[id];
          return (
            <li key={id} className="border-t-2 border-gold pt-5">
              <Icon className="h-8 w-8 text-brand" strokeWidth={1.5} />
              <h3 className="mt-4 text-2xl leading-snug">{title[locale]}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                {text[locale]}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
