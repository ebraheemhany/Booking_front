"use client";

import { Controller, useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  RegisterFormValues,
} from "@/lib/validations/register_validation";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/component_items/FormInput";
import { RoleSelect } from "@/component_items/RoleSelect";
import { AuthFormError } from "@/component_items/auth/AuthFormError";
import { TermsNote } from "@/component_items/auth/TermsNote";
import { AuthHeader } from "@/component_items/auth/AuthHeader";
import { AuthTabs } from "@/component_items/auth/AuthTabs";
import { useRegister } from "@/hooks/use-register";

export default function RegisterPage() {
  const t = useTranslations("Auth");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "customer" },
  });

  const { mutate: signUp, isPending, error } = useRegister();

  return (
    <>
      <AuthTabs />
      <AuthHeader title={t("registerTitle")} subtitle={t("registerSubtitle")} />

      <form
        noValidate
        onSubmit={handleSubmit((data) => signUp(data))}
        className="flex flex-col gap-5"
      >
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
          <FormInput
            label={t("firstName")}
            type="text"
            autoComplete="given-name"
            {...register("first_name")}
            error={errors.first_name?.message}
          />
          <FormInput
            label={t("lastName")}
            type="text"
            autoComplete="family-name"
            {...register("last_name")}
            error={errors.last_name?.message}
          />
        </div>

        <FormInput
          label={t("email")}
          type="email"
          autoComplete="email"
          dir="ltr"
          {...register("email")}
          error={errors.email?.message}
        />

        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <RoleSelect
              value={field.value}
              onChange={field.onChange}
              error={errors.role?.message}
            />
          )}
        />

        <FormInput
          label={t("password")}
          type="password"
          autoComplete="new-password"
          {...register("password")}
          error={errors.password?.message}
        />

        <AuthFormError error={error} />

        <Button
          type="submit"
          disabled={isPending}
          className="h-12 w-full text-base font-bold"
        >
          {isPending ? t("registering") : t("registerCta")}
        </Button>

        <TermsNote />
      </form>
    </>
  );
}
