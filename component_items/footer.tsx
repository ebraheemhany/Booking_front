"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Mail, Phone } from "lucide-react";
import { FaApplePay, FaCcMastercard, FaCcVisa, FaWhatsapp } from "react-icons/fa6";
import logo from "@/public/image/logo.png";
import ThemeToggle from "@/component_items/ThemeToggle";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { CARD_PAYMENT_READY, SITE, whatsappUrl } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

const languageOptions = [
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
  { code: "pl", label: "Polski" },
  { code: "ru", label: "Русский" },
  { code: "uk", label: "Українська" },
];

const linkClass = "text-white/65 transition-colors hover:text-white";

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

export const Footer = () => {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tMenu = useTranslations("SideMenu");
  const tNights = useTranslations("NightsHero");
  const tWhatsApp = useTranslations("WhatsApp");
  const tLegal = useTranslations("Legal");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <footer className="print:hidden bg-night text-white dark:border-t dark:border-border dark:bg-[#05141a]">
      <div className="container-page pb-24 pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.3fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              {/* خلفية فاتحة لأن أجزاء اللوجو الكحلي بتختفي على الكحلي */}
              <span className="flex h-14 w-14 items-center justify-center bg-white">
                <Image src={logo} alt="" width={48} height={48} />
              </span>
              <p className="text-lg font-bold">{t("tagline")}</p>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
              {t("description")}
            </p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          <FooterColumn title={t("servicesTitle")}>
            <li>
              <Link href="/feature/lemozeen" className={linkClass}>
                {tNav("limousine")}
              </Link>
            </li>
            <li>
              <Link href="/feature/fast-track" className={linkClass}>
                {tNav("fastTrack")}
              </Link>
            </li>
            <li>
              <Link href="/feature/stays" className={linkClass}>
                {tNav("stays")}
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title={t("accountTitle")}>
            <li>
              <Link href="/feature/login" className={linkClass}>
                {t("signIn")}
              </Link>
            </li>
            <li>
              <Link href="/feature/register" className={linkClass}>
                {t("createAccount")}
              </Link>
            </li>
            <li>
              <Link href="/feature/profile_page" className={linkClass}>
                {t("myProfile")}
              </Link>
            </li>
            <li>
              <Link href="/feature/BookingPage" className={linkClass}>
                {tMenu("bookingPage")}
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title={t("contactTitle")}>
            <li>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className={`flex items-center gap-2.5 ${linkClass}`}
              >
                <Phone className="h-4 w-4 text-white/65" />
                <span dir="ltr">{SITE.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className={`flex items-center gap-2.5 ${linkClass}`}
              >
                <Mail className="h-4 w-4 text-white/65" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl(tWhatsApp("general"))}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 ${linkClass}`}
              >
                <FaWhatsapp className="h-4 w-4 text-white/65" />
                {tNights("chatWithUs")}
              </a>
            </li>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <nav
            aria-label={t("languageTitle")}
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm"
          >
            {languageOptions.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                lang={code}
                onClick={() => router.replace(pathname, { locale: code })}
                aria-current={code === locale ? "true" : undefined}
                className={
                  code === locale ? "font-semibold text-white" : linkClass
                }
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center justify-between gap-6">
            {CARD_PAYMENT_READY && (
              <div
                role="img"
                aria-label={t("paymentMethodsTitle")}
                className="flex items-center gap-3 text-3xl text-white/65"
              >
                <FaCcVisa />
                <FaCcMastercard />
                <FaApplePay className="text-4xl" />
              </div>
            )}
            <ThemeToggle />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm text-white/65">
          <p>
            {t("copyright")} {t("developedBy")} Ibrahim Hany
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/terms" className={linkClass}>
              {tLegal("termsTitle")}
            </Link>
            <Link href="/privacy" className={linkClass}>
              {tLegal("privacyTitle")}
            </Link>
            <Link href="/credits" className={linkClass}>
              {locale === "ar" ? "مصادر الصور" : "Photo credits"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
