"use client";

import { useState } from "react";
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
import { Link, usePathname } from "@/i18n/navigation";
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
        className="w-80 gap-0 overflow-y-auto border-border bg-card p-0 text-foreground"
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-border px-5">
          <SheetTitle className="font-display text-2xl font-semibold text-brand">
            Masar
          </SheetTitle>
          <button
            type="button"
            onClick={close}
            aria-label={tCommon("close")}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-3">
          {navLinks.map(({ key, href, icon: Icon }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-12 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary/15 text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5 text-brand" />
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
            className="mt-2 flex h-12 items-center gap-3 rounded-lg border-t border-border px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Globe className="h-5 w-5 text-brand" />
            <span dir="ltr">
              {lang.toUpperCase()} · {currency}
            </span>
          </button>
        </nav>

        <div className="mt-auto flex flex-col gap-3 p-5">
          <Link
            href="/feature/register"
            onClick={close}
            className="flex h-11 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
          >
            {t("createAccount")}
          </Link>
          <Link
            href="/feature/login"
            onClick={close}
            className="flex h-11 items-center justify-center rounded-lg border border-border text-sm font-semibold transition-colors hover:bg-muted"
          >
            {t("login")}
          </Link>
          <div className="mt-2 flex justify-center text-muted-foreground">
            <SocialLinks />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
