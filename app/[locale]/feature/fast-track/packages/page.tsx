import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FastTrackPackages } from "@/component_items/FastTrackPackages";
import { HeroSection } from "@/component_items/Hero_page_Section";
import { fastTrackCopy } from "@/data/fastTrackPackages";
import { buildMetadata, type LocaleParams } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HeroFastTrack" });
  return buildMetadata({
    locale,
    path: "/feature/fast-track/packages",
    title: fastTrackCopy[locale === "ar" ? "ar" : "en"].title,
    description: t("description"),
  });
}

export default async function FastTrackPackagesPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("HeroFastTrack");
  const copy = fastTrackCopy[locale === "ar" ? "ar" : "en"];

  return (
    <>
      <HeroSection
        tagline={copy.eyebrow}
        title={copy.title}
        description={t("description")}
        image="/image/air_1.jpg"
      />
      <FastTrackPackages />
    </>
  );
}
