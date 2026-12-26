import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { privateMetadata, type LocaleParams } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SideMenu" });
  return privateMetadata(t("profilePage"));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
