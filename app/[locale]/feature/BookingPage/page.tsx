import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookingsList } from "@/component_items/booking/BookingsList";
import type { LocaleParams } from "@/lib/seo";
import { PersistedGate } from "@/store/PersistedGate";

export default async function Page({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Bookings");

  return (
    <div className="mx-auto min-h-screen w-full max-w-4xl px-4 py-10 md:py-14">
      <h1 className="text-3xl font-bold leading-tight">{t("title")}</h1>
      <p className="mt-2 text-muted-foreground">{t("subtitle")}</p>
      <PersistedGate
        fallback={
          <div className="mt-20 h-64 animate-pulse rounded-2xl bg-muted" />
        }
      >
        <BookingsList />
      </PersistedGate>
    </div>
  );
}
