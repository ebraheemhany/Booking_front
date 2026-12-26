import { getTranslations, setRequestLocale } from "next-intl/server";
import ProfilePage from "@/component_items/ProfilePage";
import type { LocaleParams } from "@/lib/seo";
import { PersistedGate } from "@/store/PersistedGate";

export default async function Page({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Profile");
  const tMenu = await getTranslations("SideMenu");

  return (
    <div className="mx-auto min-h-screen w-full max-w-4xl px-4 py-10 md:py-14">
      <h1 className="text-3xl font-bold leading-tight">
        {tMenu("profilePage")}
      </h1>
      <p className="mb-8 mt-2 text-muted-foreground">{t("deviceNote")}</p>
      <PersistedGate
        fallback={<div className="h-64 animate-pulse rounded-2xl bg-muted" />}
      >
        <ProfilePage />
      </PersistedGate>
    </div>
  );
}
