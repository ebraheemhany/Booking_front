import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function AuthLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("NightsHero");

  return (
    <div className="grid min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">{children}</div>
      </div>

      <div className="relative hidden lg:block">
        <Image
          src="/image/hero_2.jpg"
          alt=""
          fill
          loading="eager"
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1e3d] via-[#0b1e3d]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <p className="text-3xl font-bold leading-snug">{t("title")}</p>
          <p className="mt-3 max-w-md leading-relaxed text-white/80">
            {t("description")}
          </p>
        </div>
      </div>
    </div>
  );
}
