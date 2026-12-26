"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const tabs = [
  { href: "/feature/login", key: "loginTab" },
  { href: "/feature/register", key: "registerTab" },
] as const;

export function AuthTabs() {
  const t = useTranslations("Auth");
  const pathname = usePathname();

  return (
    <nav className="mb-8 grid grid-cols-2 rounded-xl bg-muted p-1">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-lg py-2.5 text-center text-sm font-semibold transition-colors ${
              isActive
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t(tab.key)}
          </Link>
        );
      })}
    </nav>
  );
}
