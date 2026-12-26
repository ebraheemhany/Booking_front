import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/component_items/LegalPage";
import { terms } from "@/data/legal";
import { buildMetadata, type LocaleParams } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Legal" });
  return buildMetadata({ locale, path: "/terms", title: t("termsTitle") });
}

export default async function Page({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <LegalPage
      title={t("termsTitle")}
      updatedLabel={t("updated")}
      documents={terms}
    />
  );
}
