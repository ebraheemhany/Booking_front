"use client";

import { AxiosError } from "axios";
import { useTranslations } from "next-intl";
import { CircleAlert } from "lucide-react";

/** بيعرض رسالة السيرفر لو موجودة، وإلا رسالة عامة مترجمة */
export function AuthFormError({
  error,
}: {
  error: AxiosError<{ message: string }> | null;
}) {
  const t = useTranslations("Auth.errors");
  if (!error) return null;

  const message = error.response?.data?.message;

  return (
    <p
      role="alert"
      className="flex w-full items-start gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive"
    >
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
      {typeof message === "string" && message ? message : t("generic")}
    </p>
  );
}
