"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Globe, Menu } from "lucide-react";
import logo from "@/public/image/logo.png";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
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
      className={`print:hidden sticky top-0 z-40 transition-colors duration-300 ${hasHero ? "-mb-20" : ""} ${
        overlay ? "text-white" : "bg-card text-foreground shadow-sm"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image src={logo} alt="" width={48} height={48} loading="eager" />
          <span className="font-display text-2xl font-semibold">Masar</span>
        </Link>

        <nav className="hidden h-full items-center gap-3 whitespace-nowrap lg:flex">
          {navLinks.map(({ key, href }) => {
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-full items-center gap-2 px-4 font-medium transition-opacity after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 ${
                  isActive ? "after:bg-current" : "opacity-85 hover:opacity-100"
                }`}
              >
                {t(key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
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
            href="/feature/login"
            className="flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
          >
            {tMenu("login")}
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
