import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const linkClass = "font-semibold text-brand hover:underline";

export function TermsNote() {
  const t = useTranslations("Auth");

  return (
    <p className="text-center text-sm leading-relaxed text-muted-foreground">
      {t.rich("terms", {
        terms: (chunks) => (
          <Link href="/terms" className={linkClass}>
            {chunks}
          </Link>
        ),
        privacy: (chunks) => (
          <Link href="/privacy" className={linkClass}>
            {chunks}
          </Link>
        ),
      })}
    </p>
  );
}
