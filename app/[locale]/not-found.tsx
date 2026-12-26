import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const links = [
  { href: "/feature/lemozeen", key: "limousine" },
  { href: "/feature/fast-track", key: "fastTrack" },
  { href: "/feature/stays", key: "stays" },
] as const;

export default function NotFound() {
  const t = useTranslations("ErrorPages");
  const tNav = useTranslations("Nav");

  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-7xl font-semibold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-bold">{t("notFoundTitle")}</h1>
      <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
        {t("notFoundDescription")}
      </p>
      <Link
        href="/"
        className="mt-8 flex h-12 items-center rounded-lg bg-primary px-7 font-bold text-primary-foreground transition-colors hover:bg-primary/85"
      >
        {t("backHome")}
      </Link>
      <nav className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-brand">
        {links.map(({ href, key }) => (
          <Link key={key} href={href} className="py-1 hover:underline">
            {tNav(key)}
          </Link>
        ))}
      </nav>
    </div>
  );
}
