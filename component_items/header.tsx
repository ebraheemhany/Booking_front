"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Globe, Menu } from "lucide-react";
import logo from "@/public/image/logo.png";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { AUTH_READY } from "@/lib/site";
import { useCurrency } from "./context/CurrencyContext";
import LanguageCurrencyModal from "./LanguageCurrencyModal";
import SideMenu from "./sideMenu";

const navLinks = [
  { key: "limousine", href: "/feature/lemozeen" },
  { key: "fastTrack", href: "/feature/fast-track" },
  { key: "stays", href: "/feature/stays" },
] as const;

/** صفحات بتبدأ بصورة كبيرة، فالهيدر بيبقى شفاف فوقها لحد السكرول */
const HERO_PATHS = [
  "/",
  "/feature/lemozeen",
  "/feature/fast-track",
  "/feature/fast-track/packages",
  "/feature/stays",
];

/** خط دهبي تحت الهيدر بينزل بسن حوالين الشعار، وبيتقفل مع السكرول */
function HeaderCrest({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-full -mt-px flex origin-top transition duration-500 ${
        visible ? "" : "scale-y-0 opacity-0"
      }`}
    >
      <span className="h-0.5 flex-1 bg-gold" />
      <svg
        viewBox="0 0 360 56"
        className="hidden h-14 w-90 shrink-0 overflow-visible xl:block"
      >
        <path
          d="M0 1H62C118 1 136 28 180 53C224 28 242 1 298 1H360"
          className="fill-night stroke-gold"
          strokeWidth="2"
        />
      </svg>
      <span className="h-0.5 flex-1 bg-gold" />
    </div>
  );
}

/** طريق تحت الهيدر، والسيارة بتمشي عليه مع السكرول لحد آخر الصفحة */
function HeaderRoad({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-x-clip transition-opacity duration-300 ${
        visible ? "" : "opacity-0"
      }`}
    >
      <div className="border-b-2 border-dashed border-gold/35" />
      <div className="page-road absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold rtl:origin-right" />
      <div className="page-car absolute inset-x-0 bottom-0 [--dir:1] motion-reduce:hidden rtl:[--dir:-1]">
        <Image
          src="/image/cutout-hyundai-elantra.webp"
          alt=""
          width={44}
          height={22}
          className="h-auto w-11 rtl:-scale-x-100"
        />
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Nav");
  const tCommon = useTranslations("Common");
  const tMenu = useTranslations("SideMenu");
  const { currency, setCurrency } = useCurrency();
  const [modalOpen, setModalOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const hasHero = HERO_PATHS.includes(pathname);
  const overlay = hasHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleSave(newLang: string, newCurrency: string) {
    setCurrency(newCurrency);
    router.replace(`${pathname}${window.location.search}`, { locale: newLang });
  }

  return (
    <header
      className={`print:hidden sticky top-0 z-40 bg-night text-white ${hasHero ? "-mb-20" : ""}`}
    >
      <HeaderCrest visible={overlay} />
      <HeaderRoad visible={!overlay} />

      <div className="container-page relative flex h-20 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-[5rem]">
        <Link
          href="/"
          aria-label="Masar"
          className="flex shrink-0 items-center gap-2.5 lg:order-2 lg:h-full lg:gap-3"
        >
          <span
            aria-hidden="true"
            className={`hidden w-22 text-end text-3xl font-semibold lg:block ${locale === "ar" ? "font-heading" : "font-display"}`}
          >
            {locale === "ar" ? "مسار" : "Masar"}
          </span>
          <span className="block h-12 w-12 lg:h-20 lg:w-16 xl:w-26">
            <Image
              src={logo}
              alt=""
              width={104}
              height={104}
              loading="eager"
              className={`h-full w-full origin-top object-contain transition-transform duration-500 lg:mt-2 lg:h-16 xl:h-26 ${
                overlay ? "" : "xl:scale-[0.62]"
              }`}
            />
          </span>
          <span
            aria-hidden="true"
            className="font-display text-2xl font-semibold lg:hidden"
          >
            Masar
          </span>
          <span
            aria-hidden="true"
            className={`hidden w-22 text-3xl font-semibold lg:block ${locale === "ar" ? "font-display" : "font-heading"}`}
          >
            {locale === "ar" ? "Masar" : "مسار"}
          </span>
        </Link>

        <nav className="-ms-3 hidden h-full items-center whitespace-nowrap lg:order-1 lg:flex xl:gap-3">
          {navLinks.map(({ key, href }) => {
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-11 items-center px-3 font-semibold xl:text-lg transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-center after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  isActive ? "text-gold" : "after:scale-x-0"
                }`}
              >
                {t(key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 lg:order-3 lg:justify-self-end">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-colors hover:bg-current/10 sm:flex"
          >
            <Globe className="h-4 w-4" />
            <span dir="ltr">
              {locale.toUpperCase()} · {currency}
            </span>
          </button>

          <Link
            href={AUTH_READY ? "/feature/login" : "/feature/BookingPage"}
            className="flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold whitespace-nowrap max-[400px]:px-3 max-[400px]:text-xs text-primary-foreground transition-colors hover:bg-primary/85"
          >
            {tMenu(AUTH_READY ? "login" : "bookingPage")}
          </Link>

          <SideMenu
            trigger={
              <button
                type="button"
                aria-label={tCommon("menu")}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-current transition-colors hover:bg-current/10"
              >
                <Menu className="h-5 w-5" />
              </button>
            }
            lang={locale}
            currency={currency}
            onLanguageClick={() => setModalOpen(true)}
          />
        </div>
      </div>

      <LanguageCurrencyModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSave={handleSave}
        currentCurrency={currency}
      />
    </header>
  );
}
