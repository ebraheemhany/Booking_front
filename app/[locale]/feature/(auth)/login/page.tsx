"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  LoginFormValues,
} from "@/lib/validations/login_validation";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/component_items/FormInput";
import { AuthFormError } from "@/component_items/auth/AuthFormError";
import { TermsNote } from "@/component_items/auth/TermsNote";
import { AuthHeader } from "@/component_items/auth/AuthHeader";
import { AuthTabs } from "@/component_items/auth/AuthTabs";
import { Link } from "@/i18n/navigation";
import { useLogin } from "@/hooks/use-login";

function LoginForm() {
  const t = useTranslations("Auth");
  const resetDone = useSearchParams().get("reset") === "success";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const { mutate: login, isPending, error } = useLogin();

  return (
    <>
      <AuthTabs />
      <AuthHeader title={t("loginTitle")} subtitle={t("loginSubtitle")} />

      {resetDone && (
        <p className="mb-6 rounded-lg bg-success/10 px-4 py-3 text-sm text-success">
          {t("resetDone")}
        </p>
      )}

      <form
        noValidate
        onSubmit={handleSubmit((data) => login(data))}
        className="flex flex-col gap-5"
      >
        <FormInput
          label={t("email")}
          type="email"
          autoComplete="email"
          dir="ltr"
          {...register("email")}
          error={errors.email?.message}
        />
        <FormInput
          label={t("password")}
          type="password"
          autoComplete="current-password"
          {...register("password")}
          error={errors.password?.message}
        />

        <Link
          href="/feature/Forget_Password"
          className="-mt-2 self-end text-sm font-medium text-brand hover:underline"
        >
          {t("forgot")}
        </Link>

        <AuthFormError error={error} />

        <Button
          type="submit"
          disabled={isPending}
          className="h-12 w-full text-base font-bold"
        >
          {isPending ? t("loggingIn") : t("loginTab")}
        </Button>

        <TermsNote />
      </form>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
