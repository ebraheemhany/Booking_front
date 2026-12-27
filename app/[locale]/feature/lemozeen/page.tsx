import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/component_items/Hero_page_Section";
import { SignInBanner } from "@/component_items/SignInBanner";
import { TripSearch } from "@/component_items/search/TripSearch";
import { buildMetadata, type LocaleParams } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HeroLimousine" });
  return buildMetadata({
    locale,
    path: "/feature/lemozeen",
    title: t("title"),
    description: t("description"),
  });
}

export default async function LimousinePage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("HeroLimousine");

  return (
    <>
      <HeroSection
        tagline={t("tagline")}
        title={t("title")}
        description={t("description")}
        image="/image/hero_car.webp"
      />
      <TripSearch source="lemozeen" showAirportField={false} />
      <SignInBanner />
    </>
  );
}
