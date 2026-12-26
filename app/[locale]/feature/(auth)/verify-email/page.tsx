// app/feature/(auth)/verify-email/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { OtpInput } from "@/component_items/OtpInput";
import { AuthFormError } from "@/component_items/auth/AuthFormError";
import { AuthHeader } from "@/component_items/auth/AuthHeader";
import { useRouter } from "@/i18n/navigation";
import { forgetPasswordRequest } from "@/lib/api/auth";
import { useVerifyOtp } from "@/hooks/use-verify-otp";

const RESEND_SECONDS = 60 * 5;

function formatCountdown(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function VerifyEmailForm() {
  const t = useTranslations("Auth");
  const router = useRouter();
  const email = useSearchParams().get("email") ?? "";

  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(RESEND_SECONDS);

  const { mutate: verifyOtp, isPending, error } = useVerifyOtp();
  const resend = useMutation<unknown, AxiosError<{ message: string }>>({
    mutationFn: () => forgetPasswordRequest({ email }),
    onSuccess: () => {
      setCountdown(RESEND_SECONDS);
      setOtp("");
      toast.success(t("codeSent"));
    },
  });

  useEffect(() => {
    if (countdown === 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return;

    verifyOtp(
      { email, code: otp },
      {
        onSuccess: (data) => {
          router.push(
            `/feature/reset-password?token=${encodeURIComponent(data.resetToken)}`,
          );
        },
      },
    );
  };

  return (
    <>
      <AuthHeader
        title={t("verifyTitle")}
        subtitle={t("verifySubtitle", { email: email || t("yourEmail") })}
      />

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <OtpInput value={otp} onChange={setOtp} />

        <AuthFormError error={error ?? resend.error} />

        <Button
          type="submit"
          disabled={isPending || otp.length !== 6}
          className="h-12 w-full text-base font-bold"
        >
          {isPending ? t("verifying") : t("verifyCta")}
        </Button>

        <div className="text-center text-sm text-muted-foreground">
          {countdown > 0 ? (
            t("resendIn", { time: formatCountdown(countdown) })
          ) : (
            <button
              type="button"
              onClick={() => resend.mutate()}
              disabled={resend.isPending || !email}
              className="font-medium text-brand hover:underline disabled:opacity-60"
            >
              {resend.isPending ? t("sending") : t("resend")}
            </button>
          )}
        </div>
      </form>
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailForm />
    </Suspense>
  );
}
