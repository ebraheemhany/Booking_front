// hooks/use-verify-otp.ts
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { verifyOtpRequest, VerifyOtpPayload, VerifyOtpResponse } from "@/lib/api/auth";

interface ApiError {
  message: string;
}

export function useVerifyOtp() {
  return useMutation<VerifyOtpResponse, AxiosError<ApiError>, VerifyOtpPayload>({
    // التنقل بيحصل في الصفحة نفسها لأنه محتاج الـ resetToken
    mutationFn: verifyOtpRequest,
  });
}