import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { privateMetadata, type LocaleParams } from "@/lib/seo";
import { PersistedGate } from "@/store/PersistedGate";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Checkout" });
  return privateMetadata(t("confirmBooking"));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PersistedGate>{children}</PersistedGate>;
}
