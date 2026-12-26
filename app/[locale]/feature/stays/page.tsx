import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/component_items/Hero_page_Section";
import { StaysSearch } from "@/component_items/hotels/StaysSearch";
import { SignInBanner } from "@/component_items/SignInBanner";
import { buildMetadata, type LocaleParams } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    locale,
    path: "/feature/stays",
    title: t("staysTitle"),
    description: t("staysDescription"),
  });
}

export default async function StaysPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("HeroStays");

  return (
    <>
      <HeroSection
        tagline={t("tagline")}
        title={t("title")}
        description={t("description")}
        image="/image/hotal_2.jpg"
      />
      <StaysSearch />
      <SignInBanner />
    </>
  );
}
