import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { airportKeys } from "@/component_items/airportData";
import { FastTrackRunway } from "@/component_items/FastTrackRunway";
import { HeroSection } from "@/component_items/Hero_page_Section";
import { SignInBanner } from "@/component_items/SignInBanner";
import { TripSearch } from "@/component_items/search/TripSearch";
import { fastTrackCopy } from "@/data/fastTrackPackages";
import { Link } from "@/i18n/navigation";
import { buildMetadata, type LocaleParams } from "@/lib/seo";
import { AIRPORT_TRIP_TYPES } from "@/lib/trip";

interface Props extends LocaleParams {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HeroFastTrack" });
  return buildMetadata({
    locale,
    path: "/feature/fast-track",
    title: t("title"),
    description: t("description"),
  });
}

export default async function FastTrackPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const copy = fastTrackCopy[locale === "ar" ? "ar" : "en"];
  const t = await getTranslations("HeroFastTrack");

  // عروض الصفحة الرئيسية بتفتح الصفحة على رحلة جاهزة: ?trip=departure&airport=hbe
  const query = await searchParams;
  const tripType = AIRPORT_TRIP_TYPES.find((type) => type === query.trip);
  const airport = airportKeys.find((key) => key === query.airport);

  return (
    <>
      <HeroSection
        tagline={t("tagline")}
        title={t("title")}
        description={t("description")}
        image="/image/air_4.jpeg"
        action={
          <Link
            href="/feature/fast-track/packages"
            className="inline-flex h-13 items-center rounded-full bg-gold px-8 font-semibold text-night transition-colors hover:bg-white"
          >
            {copy.packagesLink}
          </Link>
        }
      />
      <div id="cars" className="scroll-mt-24">
        <TripSearch
          source="fastTrack"
          allowedTripTypes={AIRPORT_TRIP_TYPES}
          preset={
            tripType ? { tripType, airport: airport ?? "cai" } : undefined
          }
        />
      </div>
      <FastTrackRunway locale={locale === "ar" ? "ar" : "en"} />
      <SignInBanner />
    </>
  );
}
