"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Mail, Phone } from "lucide-react";
import {
  FaApplePay,
  FaCcMastercard,
  FaCcVisa,
  FaWhatsapp,
} from "react-icons/fa6";
import logo from "@/public/image/logo.png";
import ThemeToggle from "@/component_items/ThemeToggle";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { AUTH_READY, CARD_PAYMENT_READY, SITE, whatsappUrl } from "@/lib/site";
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

const linkClass = "text-white/75 transition-colors hover:text-gold";

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="text-lg font-semibold text-gold">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">{children}</ul>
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
    <footer className="relative print:hidden overflow-clip bg-night text-white dark:bg-[#05141a]">
      {/* اسم مسار في الخلفية ورا المحتوى */}
      <p
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-b from-gold/20 to-gold/5 bg-clip-text text-center font-semibold whitespace-nowrap text-transparent select-none ${
          locale === "ar"
            ? "font-heading text-[clamp(11rem,34vw,31rem)] leading-[1.15]"
            : "font-display text-[clamp(8rem,31vw,29rem)] leading-[1.1]"
        }`}
      >
        {locale === "ar" ? "مسار" : "Masar"}
      </p>

      <div className="container-page relative pt-10 pb-8 md:pt-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl font-heading text-3xl leading-tight font-semibold text-balance lg:text-5xl rtl:leading-[1.35]">
            {tNights("title")}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl(tWhatsApp("general"))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-2.5 rounded-full bg-gold px-7 font-semibold text-night transition-opacity hover:opacity-90"
            >
              <FaWhatsapp className="h-5 w-5" />
              {tNights("chatWithUs")}
            </a>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="flex min-h-12 items-center gap-2.5 rounded-full border border-white/25 px-6 font-semibold transition-colors hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
              <span dir="ltr">{SITE.phone}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 lg:grid-cols-[1.8fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-start gap-4">
              <Image
                src={logo}
                alt="Masar"
                width={80}
                height={80}
                className="shrink-0"
              />
              <p className="max-w-sm text-sm leading-relaxed text-white/75">
                {t("description")}
              </p>
            </div>
            <div className="mt-4">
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
            {AUTH_READY && (
              <>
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
              </>
            )}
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

          <FooterColumn
            title={t("contactTitle")}
            className="col-span-2 lg:col-span-1"
          >
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className={`flex items-center gap-2.5 ${linkClass}`}
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="min-w-0 break-words">{SITE.email}</span>
              </a>
            </li>
          </FooterColumn>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 lg:flex-row lg:items-center lg:justify-between">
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
                  code === locale ? "font-semibold text-gold" : linkClass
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-white/75 max-lg:pb-12">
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
