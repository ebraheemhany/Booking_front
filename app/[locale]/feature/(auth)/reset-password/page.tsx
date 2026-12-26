// app/feature/(auth)/reset-password/page.tsx
"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Circle } from "lucide-react";
import {
  resetPasswordSchema,
  ResetPasswordFormValues,
} from "@/lib/validations/reset_password_validation";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/component_items/FormInput";
import { AuthFormError } from "@/component_items/auth/AuthFormError";
import { AuthHeader } from "@/component_items/auth/AuthHeader";
import { Link } from "@/i18n/navigation";
import { useResetPassword } from "@/hooks/use-reset-password";

function ResetPasswordForm() {
  const t = useTranslations("Auth");
  const resetToken = useSearchParams().get("token") ?? "";
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const { mutate: resetPassword, isPending, error } = useResetPassword();
  const password = useWatch({ control, name: "password" }) ?? "";

  if (!resetToken) {
    return (
      <>
        <AuthHeader title={t("resetTitle")} subtitle={t("missingToken")} />
        <Link
          href="/feature/Forget_Password"
          className="font-medium text-brand hover:underline"
        >
          {t("sendCode")}
        </Link>
      </>
    );
  }

  return (
    <>
      <AuthHeader title={t("resetTitle")} subtitle={t("resetSubtitle")} />

      <form
        noValidate
        onSubmit={handleSubmit((data) =>
          resetPassword({ resetToken, newPassword: data.password }),
        )}
        className="flex flex-col gap-5"
      >
        <FormInput
          label={t("newPassword")}
          type="password"
          autoComplete="new-password"
          {...register("password")}
          error={errors.password?.message}
        />

        <PasswordRules password={password} />

        <FormInput
          label={t("confirmPassword")}
          type="password"
          autoComplete="new-password"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        <AuthFormError error={error} />

        <Button
          type="submit"
          disabled={isPending}
          className="h-12 w-full text-base font-bold"
        >
          {isPending ? t("resetting") : t("resetCta")}
        </Button>
      </form>
    </>
  );
}

function PasswordRules({ password }: { password: string }) {
  const t = useTranslations("Auth");
  const rules = [
    { key: "ruleLength", valid: password.length >= 8 },
    { key: "ruleUpper", valid: /[A-Z]/.test(password) },
    { key: "ruleNumber", valid: /[0-9]/.test(password) },
  ] as const;

  return (
    <ul className="-mt-2 flex flex-col gap-1.5">
      {rules.map((rule) => {
        const Icon = rule.valid ? Check : Circle;
        return (
          <li
            key={rule.key}
            className={`flex items-center gap-2 text-sm transition-colors ${
              rule.valid ? "text-success" : "text-muted-foreground"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {t(rule.key)}
          </li>
        );
      })}
    </ul>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
