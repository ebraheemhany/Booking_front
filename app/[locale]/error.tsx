"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useTranslations("ErrorPages");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <h1 className="text-3xl font-bold">{t("errorTitle")}</h1>
      <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
        {t("errorDescription")}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button className="h-12 px-7 font-bold" onClick={() => retry()}>
          {t("retry")}
        </Button>
        <Link
          href="/"
          className="flex h-12 items-center rounded-lg border border-border bg-card px-7 font-bold transition-colors hover:border-primary"
        >
          {t("backHome")}
        </Link>
      </div>
    </div>
  );
}
