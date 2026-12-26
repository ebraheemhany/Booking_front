// lib/validations/reset_password_validation.ts
// الرسائل هنا مفاتيح ترجمة من Auth.errors
import { z } from "zod";

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "passwordLength")
      .regex(/[A-Z]/, "passwordUpper")
      .regex(/[0-9]/, "passwordNumber"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "passwordMismatch",
    path: ["confirmPassword"],
  });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
