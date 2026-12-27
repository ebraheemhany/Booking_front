import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

/** لينك الموقع بعد النشر (NEXT_PUBLIC_SITE_URL) — بيتحط في الروابط اللي جوجل بيقراها */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// من غير NEXT_PUBLIC_SITE_URL بناخد دومين Vercel، عشان localhost مايوصلش لجوجل
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000")
).replace(/\/$/, "");

const OG_LOCALE: Record<string, string> = {
  ar: "ar_EG",
  en: "en_US",
  ru: "ru_RU",
  de: "de_DE",
  es: "es_ES",
  uk: "uk_UA",
  pl: "pl_PL",
};

export interface LocaleParams<T = unknown> {
  params: Promise<{ locale: string } & T>;
}

/** نفس الصفحة بكل لغات الموقع */
export function languageUrls(path: string) {
  return {
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`]),
    ),
    "x-default": `${SITE_URL}/${routing.defaultLocale}${path}`,
  };
}

interface PageMetadata {
  locale: string;
  /** المسار من غير اللغة، زي "/feature/stays" */
  path: string;
  title: string;
  description?: string;
  image?: string;
  /** العنوان زي ما هو من غير "| Masar" */
  absoluteTitle?: boolean;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image = "/image/og.jpg",
  absoluteTitle = false,
}: PageMetadata): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: "website",
      siteName: "Masar",
      title,
      description,
      url,
      locale: OG_LOCALE[locale],
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** صفحات خاصة بالعميل (حجز، ملف شخصي، دخول) — مالهاش لازمة في نتائج البحث */
export function privateMetadata(title: string): Metadata {
  return { title, robots: { index: false, follow: true } };
}
