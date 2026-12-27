import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { redirect } from "@/i18n/navigation";
import { AUTH_READY } from "@/lib/site";

export default async function AuthLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!AUTH_READY) redirect({ href: "/feature/BookingPage", locale });
  const t = await getTranslations("NightsHero");

  return (
    <div className="grid min-h-[calc(100dvh-5rem)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">{children}</div>
      </div>

      <div className="relative hidden lg:block">
        <Image
          src="/image/egypt-felucca.webp"
          alt=""
          fill
          loading="eager"
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <p className="font-heading text-4xl font-semibold leading-snug">{t("title")}</p>
          <p className="mt-3 max-w-md leading-relaxed text-white/80">
            {t("description")}
          </p>
        </div>
      </div>
    </div>
  );
}
