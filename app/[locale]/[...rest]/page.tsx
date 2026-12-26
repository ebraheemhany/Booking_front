import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { privateMetadata, type LocaleParams } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ErrorPages" });
  return privateMetadata(t("notFoundTitle"));
}

/** أي لينك مش موجود بيفتح not-found.tsx بلغة المستخدم */
export default function CatchAllPage() {
  notFound();
}
