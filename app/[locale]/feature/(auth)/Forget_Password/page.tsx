"use client";

import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgetPasswordSchema,
  ForgetPasswordFormValues,
} from "@/lib/validations/forget_password_validation";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/component_items/FormInput";
import { AuthFormError } from "@/component_items/auth/AuthFormError";
import { AuthHeader } from "@/component_items/auth/AuthHeader";
import { Link } from "@/i18n/navigation";
import { useForgetPassword } from "@/hooks/use-forget-password";

export default function ForgetPasswordPage() {
  const t = useTranslations("Auth");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordFormValues>({
    resolver: zodResolver(forgetPasswordSchema),
  });

  const { mutate: sendOtp, isPending, error } = useForgetPassword();

  return (
    <>
      <AuthHeader title={t("forgotTitle")} subtitle={t("forgotSubtitle")} />

      <form
        noValidate
        onSubmit={handleSubmit((data) => sendOtp(data))}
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

        <AuthFormError error={error} />

        <Button
          type="submit"
          disabled={isPending}
          className="h-12 w-full text-base font-bold"
        >
          {isPending ? t("sending") : t("sendCode")}
        </Button>

        <Link
          href="/feature/login"
          className="self-center text-sm font-medium text-brand hover:underline"
        >
          {t("backToLogin")}
        </Link>
      </form>
    </>
  );
}
