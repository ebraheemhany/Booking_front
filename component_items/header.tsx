"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Bed, CarTaxiFront, Globe, Menu, PlaneTakeoff } from "lucide-react";
import logo from "@/public/image/logo.png";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useCurrency } from "./context/CurrencyContext";
import LanguageCurrencyModal from "./LanguageCurrencyModal";
import SideMenu from "./sideMenu";

const navLinks = [
  { key: "limousine", href: "/feature/lemozeen", icon: CarTaxiFront },
  { key: "fastTrack", href: "/feature/fast-track", icon: PlaneTakeoff },
  { key: "stays", href: "/feature/stays", icon: Bed },
] as const;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Nav");
  const tCommon = useTranslations("Common");
  const tMenu = useTranslations("SideMenu");
  const { currency, setCurrency } = useCurrency();
  const [modalOpen, setModalOpen] = useState(false);

  function handleSave(newLang: string, newCurrency: string) {
    setCurrency(newCurrency);
    router.replace(`${pathname}${window.location.search}`, { locale: newLang });
  }

  return (
    <header className="print:hidden sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image src={logo} alt="" width={48} height={48} loading="eager" />
          <span className="font-display text-2xl font-semibold text-brand">
            Masar
          </span>
        </Link>

        <nav className="hidden h-full items-center gap-1 md:flex">
          {navLinks.map(({ key, href, icon: Icon }) => {
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-full items-center gap-2 px-4 text-sm font-medium transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:rounded-full ${
                  isActive
                    ? "text-foreground after:bg-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t(key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="hidden h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:flex"
          >
            <Globe className="h-4 w-4" />
            <span dir="ltr">
              {locale.toUpperCase()} · {currency}
            </span>
          </button>

          <Link
            href="/feature/login"
            className="flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
          >
            {tMenu("login")}
          </Link>

          <SideMenu
            trigger={
              <button
                type="button"
                aria-label={tCommon("menu")}
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-muted"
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
