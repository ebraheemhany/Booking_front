// lib/validations/login_validation.ts
// الرسائل هنا مفاتيح ترجمة من Auth.errors
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
  password: z
    .string()
    .min(8, "passwordLength")
    .regex(/[A-Z]/, "passwordUpper")
    .regex(/[0-9]/, "passwordNumber"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
