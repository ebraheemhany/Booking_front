"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Bed,
  CarTaxiFront,
  Globe,
  PlaneTakeoff,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/public/image/logo.png";
import { Link, usePathname } from "@/i18n/navigation";
import { AUTH_READY } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

const navLinks = [
  { key: "limousine", href: "/feature/lemozeen", icon: CarTaxiFront },
  { key: "fastTrack", href: "/feature/fast-track", icon: PlaneTakeoff },
  { key: "stays", href: "/feature/stays", icon: Bed },
  { key: "bookingPage", href: "/feature/BookingPage", icon: ShoppingCart },
  { key: "profilePage", href: "/feature/profile_page", icon: User },
] as const;

interface Props {
  trigger: React.ReactNode;
  lang: string;
  currency: string;
  onLanguageClick: () => void;
}

export default function SideMenu({
  trigger,
  lang,
  currency,
  onLanguageClick,
}: Props) {
  const t = useTranslations("SideMenu");
  const tCommon = useTranslations("Common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>

      {/* القائمة بتفتح من نفس ناحية الزرار: شمال في العربي ويمين في غيره */}
      <SheetContent
        side={lang === "ar" ? "left" : "right"}
        showCloseButton={false}
        className="w-[min(24rem,88vw)] gap-0 overflow-y-auto border-white/10 bg-night p-0 text-white"
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <SheetTitle className="flex items-center gap-2.5 font-display text-2xl font-semibold text-white">
            <Image src={logo} alt="" width={48} height={48} />
            Masar
          </SheetTitle>
          <button
            type="button"
            onClick={close}
            aria-label={tCommon("close")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-4">
          {navLinks.map(({ key, href, icon: Icon }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-16 items-center gap-4 border-b border-white/10 font-heading text-xl font-semibold transition-colors ${
                  isActive ? "text-gold" : "hover:text-gold"
                }`}
              >
                <Icon className="h-5 w-5 text-gold" />
                {t(key)}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => {
              close();
              onLanguageClick();
            }}
            className="flex min-h-16 items-center gap-4 font-medium transition-colors hover:text-gold"
          >
            <Globe className="h-5 w-5 text-gold" />
            <span dir="ltr">
              {lang.toUpperCase()} · {currency}
            </span>
          </button>
        </nav>

        <div className="mt-auto flex flex-col gap-3 p-6">
          {AUTH_READY && (
            <>
              <Link
                href="/feature/register"
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
              >
                {t("createAccount")}
              </Link>
              <Link
                href="/feature/login"
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full border border-white/25 font-semibold transition-colors hover:border-gold hover:text-gold"
              >
                {t("login")}
              </Link>
            </>
          )}
          <div className="mt-2 flex justify-center text-white/75">
            <SocialLinks />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
