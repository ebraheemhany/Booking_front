import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogCarousel } from "@/component_items/blog/BlogCarousel";
import { FaqSection } from "@/component_items/FaqSection";
import { OffersSection } from "@/component_items/hero_section/OffersSection";
import { DestinationsSection } from "@/component_items/DestinationsSection";
import { StoryBand } from "@/component_items/StoryBand";
import { ServicesSection } from "@/component_items/ServicesSection";
import { SignInBanner } from "@/component_items/SignInBanner";
import { TestimonialsSection } from "@/component_items/TestimonialsSection";
import TravelHero from "@/component_items/TravelHero";
import { buildMetadata, type LocaleParams } from "@/lib/seo";
import { SHOW_BLOG, SHOW_SOCIAL_PROOF } from "@/lib/site";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
    absoluteTitle: true,
  });
}

export default async function Home({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <TravelHero />
      <ServicesSection />
      <DestinationsSection />
      <OffersSection />
      <StoryBand />
      {SHOW_SOCIAL_PROOF && <TestimonialsSection />}
      {SHOW_BLOG && <BlogCarousel />}
      <FaqSection />
      <SignInBanner />
    </>
  );
}
