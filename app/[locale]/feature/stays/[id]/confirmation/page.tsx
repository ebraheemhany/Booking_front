import { redirect } from "@/i18n/navigation";
import type { LocaleParams } from "@/lib/seo";

/** التأكيد بقى في صفحة الحجز نفسها، واللينك القديم بيفتح حجوزاتي */
export default async function ConfirmationPage({ params }: LocaleParams) {
  const { locale } = await params;
  redirect({ href: "/feature/BookingPage", locale });
}
