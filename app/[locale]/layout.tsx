import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { ThemeProvider } from "@/component_items/ThemeProvider";
import "../globals.css";
import { QueryProvider } from "@/providers/query-provider";
import {
  El_Messiri,
  IBM_Plex_Sans_Arabic,
  Inter,
  Playfair_Display,
} from "next/font/google";
import Header from "@/component_items/header";
import { Footer } from "@/component_items/footer";
import { routing } from "@/i18n/routing";
import { CurrencyProvider } from "@/component_items/context/CurrencyContext";
import { SITE_URL } from "@/lib/seo";
import StoreProvider from "@/store/StoreProvider";
import { AiAssistantProvider } from "@/component_items/agent/AiAssistantContext";
import { AssistantLauncher } from "@/component_items/agent/AssistantLauncher";
import { Toaster } from "sonner";

// بنحمّل مقدمًا خط Inter اللاتيني بس. باقي الخطوط بتنزل لما الصفحة تحتاجها،
// عشان ما تزاحمش الصورة الرئيسية على النت البطيء.
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600"],
  preload: false,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  // الخط البديل (Arial) فيه حروف عربي وكان هياخد مكان الخط العربي
  adjustFontFallback: false,
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  preload: false,
});

// خط العناوين لكل لغات الموقع
const messiri = El_Messiri({
  subsets: ["arabic", "latin", "cyrillic"],
  variable: "--font-messiri",
  adjustFontFallback: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: "%s | Masar" },
    description: t("description"),
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const messages = await getMessages();
  const isRtl = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} ${plexArabic.variable} ${messiri.variable}`}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider messages={messages}>
          <Toaster richColors position="top-center" />
          <CurrencyProvider>
            <ThemeProvider>
              <AiAssistantProvider>
                <StoreProvider>
                  <QueryProvider>
                    <Header />
                    <main className="flex-1">{children}</main>
                    <AssistantLauncher />
                    <Footer />
                  </QueryProvider>
                </StoreProvider>
              </AiAssistantProvider>
            </ThemeProvider>
          </CurrencyProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
